import type { ITheme } from './theme.types.ts'

const toKebabCase = (key: string) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

const toVariables = (value: object, path: string): Array<string> =>
  Object.entries(value).flatMap(([key, child]: [string, unknown]) => {
    const name = `${path}-${toKebabCase(key)}`
    return typeof child === 'object' && child !== null ? toVariables(child, name) : [`  ${name}: ${String(child)};`]
  })

export const themeToCss = (theme: ITheme) => `:root {\n${toVariables(theme, '-').join('\n')}\n}\n`
