import type { ITheme, ITypographyVariant } from './theme.types.ts'

const text = (
  fontFamily: string,
  fontWeight: ITypographyVariant['fontWeight'],
  fontSize: number,
  lineHeight: number,
): ITypographyVariant => ({ fontFamily, fontSize: `${fontSize}px`, fontWeight, lineHeight: `${lineHeight}px` })

const ui = "'Figtree', system-ui, sans-serif"
const pdf = "'Source Sans 3', system-ui, sans-serif"
const monospace = "'JetBrains Mono', ui-monospace, monospace"

export const theme: ITheme = {
  colors: {
    text: { default: '#16202e', muted: '#566273' },
    border: { default: '#d5dbe3' },
    background: { page: '#f4f6f8', surface: '#ffffff', desk: '#e6e9ee' },
    accent: { default: '#1d3f8f', soft: '#e5ebf7', border: '#9fb4dd' },
    success: { default: '#1b7242', soft: '#dff2e6' },
    error: { default: '#b3261e', soft: '#fbe6e4' },
    warning: { default: '#855600', soft: '#fff0cc' },
  },
  spacing: {
    2: '2px',
    4: '4px',
    6: '6px',
    8: '8px',
    10: '10px',
    12: '12px',
    14: '14px',
    16: '16px',
    18: '18px',
    20: '20px',
    24: '24px',
    28: '28px',
    32: '32px',
    40: '40px',
    44: '44px',
    48: '48px',
    56: '56px',
    64: '64px',
  },
  radii: { xs: '3px', sm: '4px', md: '6px', lg: '8px', xl: '10px', full: '999px' },
  shadows: { page: '0 1px 4px #16202e2e', menu: '0 8px 24px #16202e2e' },
  zIndexes: { field: 1, menu: 10 },
  transitions: { default: { duration: '0.1s', easing: 'ease-in' } },
  typography: {
    heading1: text(ui, 600, 28, 36),
    heading2: text(ui, 600, 20, 28),
    heading3: text(ui, 600, 16, 24),
    body: text(ui, 400, 15, 22),
    bodyMedium: text(ui, 500, 15, 22),
    small: text(ui, 400, 13, 18),
    smallStrong: text(ui, 600, 13, 18),
    score: text(ui, 600, 32, 38),
    codeDigit: text(ui, 500, 24, 32),
    monospace: text(monospace, 400, 13, 20),
    pdfText: text(pdf, 400, 16, 24),
    pdfTextBold: text(pdf, 700, 16, 24),
  },
}
