const contractions = [
  [/\bwon't\b/g, 'will not'],
  [/\bcan't\b/g, 'cannot'],
  [/n't\b/g, ' not'],
  [/'ve\b/g, ' have'],
  [/'re\b/g, ' are'],
  [/'ll\b/g, ' will'],
  [/'m\b/g, ' am'],
]

const normalize = (value, isCaseSensitive) => {
  const text = value
    .replace(/[‘’]/g, "'")
    .replace(/[“”„]/g, '"')
    .replace(/[–—]/g, '-')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.!?]$/, '')
  return contractions.reduce(
    (result, [pattern, full]) => result.replace(pattern, full),
    isCaseSensitive ? text : text.toLowerCase(),
  )
}

export const isAnswerCorrect = (field, value) =>
  (field.answers ?? []).some(
    (answer) => normalize(answer, field.caseSensitive) === normalize(value, field.caseSensitive),
  )
