import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Builds demo/<name> from <name>.mjs: node scripts/demo-book/build.mjs <name> (needs ffmpeg with flite)
import { chromium } from '@playwright/test'

const name = process.argv[2] ?? 'everyday-english'
const { book, units } = await import(`./${name}.mjs`)

const out = fileURLToPath(new URL(`../../demo/${name}/`, import.meta.url))
const asset = (path) => readFileSync(fileURLToPath(new URL(`../../src/assets/${path}`, import.meta.url)))
const page = { width: 760, height: 1075 }
const firstPage = 4
// The page is designed at 125%, so 760 px of the design is 608 pt of the PDF.
const pdfScale = 608 / 72 / (page.width / 96)

const font = (weight, subset, range) =>
  `@font-face{font-family:Book;font-weight:${weight};src:url(data:font/woff2;base64,${asset(`fonts/source-sans-3/source-sans-3-${subset}-${weight}-normal.woff2`).toString('base64')});unicode-range:${range}}`
const css = `
${[400, 700].flatMap((weight) => [font(weight, 'latin', 'U+0000-00FF,U+2000-206F'), font(weight, 'latin-ext', 'U+0100-02BA')]).join('')}
*{box-sizing:border-box;margin:0}
@page{margin:0}
body{font:400 16px/24px Book;color:#16202e}
section{width:760px;height:1075px;padding:36px 44px;overflow:hidden;break-after:page}
header{display:flex;gap:14px;height:88px}
h1{height:56px;padding:0 18px;background:#16202e;color:#fff;font-size:26px;line-height:56px}
.topics{padding-top:8px;color:#566273;font-size:13px;line-height:18px}
.instruction{display:flex;align-items:center;gap:12px;padding-bottom:6px;font-weight:700;height:36px}
.instruction>b{width:22px;font-size:26px;line-height:32px}
.media{display:flex;align-items:center;gap:4px}
.question{display:flex;align-items:center;gap:7px;height:36px;padding-left:34px;white-space:pre}
.question>b{width:18px}
.question>i{flex:1}
.gap{height:26px;border-bottom:1px solid #566273}
.choice{height:72px}
.options{display:flex;gap:8px;padding-left:56px}
.option{display:flex;align-items:center;gap:8px;width:190px;height:30px;padding-left:4px}
.option b{display:flex;align-items:center;justify-content:center;width:22px;height:22px;border:1px solid #d5dbe3;border-radius:11px;font-size:13px}
.columns{display:flex}
.columns>div:first-child{width:300px}
.places{padding-top:6px;white-space:pre}
.open{height:250px;margin:4px 0 0 34px;border:1px solid #566273;border-radius:4px}
`

const height = (exercise) => {
  if (exercise.open) {
    return 420
  }
  if (exercise.choices) {
    return 62 + exercise.choices.length * 72
  }
  return (exercise.gaps ? 52 : 100) + (exercise.gaps ?? exercise.matches ?? exercise.statements).length * 36
}

const gapPattern = /\{([^}]*)\}/
const gap = (id, width) => `<span class="gap" data-field="${id}" style="width:${width}px"></span>`
const mediaIcon = (exercise) => {
  const media = exercise.audio ?? exercise.video
  if (!media) {
    return ''
  }
  const icon = asset(`icons/${exercise.audio ? 'audio' : 'video'}.svg`).toString('base64')
  return `<span class="media"><img src="data:image/svg+xml;base64,${icon}" width="18" height="18">${media.label}</span>`
}

const fields = []
const addField = (exerciseId, question, field) => {
  const id = `${exerciseId}-q${question}`
  fields.push({ exerciseId, field: { id, ...field } })
  return id
}

const sentence = (exerciseId, type) => (item, index) => {
  const [text, explanation] = [item].flat()
  const [answer, width, ...variants] = gapPattern.exec(text)[1].split('|')
  const id = addField(exerciseId, index + 1, {
    type,
    answers: [answer, ...variants].map((value) => value.replaceAll('’', "'")),
    ...(explanation && { explanation }),
  })
  const [before, , after] = text.split(gapPattern)
  return `<div class="question"><b>${index + 1}</b><span>${before.trim()}</span>${gap(id, width)}<span>${after.trim()}</span></div>`
}

const renderBody = (exerciseId, exercise) => {
  if (exercise.open) {
    return `<div class="open" data-field="${addField(exerciseId, 1, { type: 'open' })}"></div>`
  }
  if (exercise.gaps) {
    return exercise.gaps.map(sentence(exerciseId, 'text')).join('')
  }
  if (exercise.matches) {
    return `<div class="columns"><div>${exercise.matches.map(sentence(exerciseId, 'match')).join('')}</div><div class="places">${exercise.places.join('\n')}</div></div>`
  }
  if (exercise.statements) {
    return exercise.statements
      .map(([text, answer], index) => {
        const id = addField(exerciseId, index + 1, { type: 'match', answers: [answer] })
        return `<div class="question"><b>${index + 1}</b><span>${text}</span><i></i>${gap(id, 48)}</div>`
      })
      .join('')
  }
  return exercise.choices
    .map(([text, options, explanation], index) => {
      const letters = options.map((option, position) => ({
        value: 'abc'[position],
        text: option.replace('*', ''),
        isCorrect: option.startsWith('*'),
      }))
      const id = addField(exerciseId, index + 1, {
        type: 'choice',
        options: letters.map(({ value, text: label }) => ({ value, text: label })),
        answers: letters.filter(({ isCorrect }) => isCorrect).map(({ value }) => value),
        explanation,
      })
      const row = letters.map(
        ({ text: label, value }) =>
          `<span class="option" data-option="${id}/${value}"><b>${value}</b><span>${label}</span></span>`,
      )
      return `<div class="choice"><div class="question"><b>${index + 1}</b><span>${text}</span></div><div class="options">${row.join('')}</div></div>`
    })
    .join('')
}

const round = (value) => Math.round(value * 10000) / 10000
const readBoxes = (browserPage) =>
  browserPage.$$eval('[data-field],[data-option],[data-exercise]', (elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect()
      const sheet = element.closest('section').getBoundingClientRect()
      return {
        key: element.dataset.field ?? element.dataset.option ?? element.dataset.exercise,
        x: (box.x - sheet.x) / sheet.width,
        y: (box.y - sheet.y) / sheet.height,
        w: box.width / sheet.width,
        h: box.height / sheet.height,
      }
    }),
  )

const ffmpeg = (...args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args])
const speechSource = (text) => `flite=voice=slt:text='${text.replaceAll(',', '\\,')}'`
const recordAudio = (file, { speech }) =>
  ffmpeg('-f', 'lavfi', '-i', speechSource(speech), '-ac', '1', '-b:a', '48k', `${out}${file}`)
const recordVideo = async (browser, file, { speech, title }) => {
  const poster = `${out}poster.png`
  const sheet = await browser.newPage({ viewport: { width: 640, height: 360 } })
  await sheet.setContent(
    `<style>${css}body{display:flex;align-items:center;justify-content:center;height:360px;background:#16202e;color:#fff;font:700 40px Book}</style>${title}`,
  )
  await sheet.screenshot({ path: poster })
  await sheet.close()
  ffmpeg(
    '-loop',
    '1',
    '-framerate',
    '5',
    '-i',
    poster,
    '-f',
    'lavfi',
    '-i',
    speechSource(speech),
    '-shortest',
    '-c:v',
    'libx264',
    '-tune',
    'stillimage',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    '-b:a',
    '64k',
    '-movflags',
    '+faststart',
    `${out}${file}`,
  )
  execFileSync('rm', [poster])
}

mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const media = []
const configUnits = []

for (const unit of units) {
  const pageFrom = firstPage + (unit.number - 1) * 2
  const exercises = []
  const sheets = []

  for (const [pageIndex, { exercises: pageExercises, lesson, topics }] of unit.pages.entries()) {
    const body = []
    for (const exercise of pageExercises) {
      const number = exercises.length + 1
      const id = `u${unit.number}-p${pageFrom + pageIndex}-ex${number}`
      const recording = exercise.audio ?? exercise.video
      const mediaId = recording && `${exercise.audio ? 'audio' : 'video'}-${recording.label.replace('.', '-')}`
      if (recording) {
        const file = `${mediaId}.${exercise.audio ? 'mp3' : 'mp4'}`
        media.push({ id: mediaId, type: exercise.audio ? 'audio' : 'video', label: recording.label, file })
        await (exercise.audio ? recordAudio(file, recording) : recordVideo(browser, file, recording))
      }
      exercises.push({
        id,
        page: pageIndex + 1,
        label: String(number),
        instruction: exercise.instruction,
        ...(exercise.explanation && { explanation: exercise.explanation }),
        ...(mediaId && { mediaIds: [mediaId] }),
      })
      body.push(
        `<article data-exercise="${id}" style="height:${height(exercise)}px"><div class="instruction"><b>${number}</b>${mediaIcon(exercise)}<span>${exercise.instruction}</span></div>${renderBody(id, exercise)}</article>`,
      )
    }
    sheets.push(
      `<section><header><h1>${lesson}</h1><div class="topics">${topics.join('<br>').replaceAll('  ', '&ensp;')}</div></header>${body.join('')}</section>`,
    )
  }

  const browserPage = await browser.newPage({ viewport: page })
  await browserPage.setContent(
    `<!doctype html><title>${book.title}, Unit ${unit.number}</title><style>${css}</style>${sheets.join('')}`,
  )
  await browserPage.evaluate(() => document.fonts.ready)
  const boxes = new Map((await readBoxes(browserPage)).map(({ key, ...box }) => [key, box]))
  const boxOf = (key) => Object.fromEntries(Object.entries(boxes.get(key)).map(([name, value]) => [name, round(value)]))
  const file = `unit-0${unit.number}.pdf`
  await browserPage.pdf({
    path: `${out}${file}`,
    width: `${608 / 72}in`,
    height: `${860 / 72}in`,
    printBackground: true,
    scale: pdfScale,
  })
  await browserPage.close()

  configUnits.push({
    number: unit.number,
    title: unit.title,
    file,
    pageFrom,
    pageTo: pageFrom + unit.pages.length - 1,
    exercises: exercises.map((exercise) => ({
      ...exercise,
      y: boxOf(exercise.id).y,
      fields: fields
        .filter(({ exerciseId }) => exerciseId === exercise.id)
        .map(({ field: { id, type, options, ...rest } }) => ({
          id,
          type,
          box: options ? unionBox(options.map(({ value }) => boxOf(`${id}/${value}`))) : boxOf(id),
          ...(options && { options: options.map((option) => ({ ...option, box: boxOf(`${id}/${option.value}`) })) }),
          ...rest,
        })),
    })),
  })
}
await browser.close()

function unionBox(boxes) {
  const x = Math.min(...boxes.map((box) => box.x))
  const y = Math.min(...boxes.map((box) => box.y))
  return {
    x,
    y,
    w: round(Math.max(...boxes.map((box) => box.x + box.w)) - x),
    h: round(Math.max(...boxes.map((box) => box.y + box.h)) - y),
  }
}

writeFileSync(
  `${out}config.json`,
  `${JSON.stringify({ schemaVersion: 1, book, media, units: configUnits }, null, 2)}\n`,
)
