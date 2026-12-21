export type THexColor = `#${string}`
type TPixels = `${number}px`

export type TSpacing = 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 24 | 28 | 32 | 40 | 44 | 48 | 56 | 64
export type TTypographyVariant =
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'body'
  | 'bodyMedium'
  | 'small'
  | 'smallStrong'
  | 'score'
  | 'codeDigit'
  | 'monospace'
  | 'pdfText'
  | 'pdfTextBold'

export interface ITypographyVariant {
  fontFamily: string
  fontSize: TPixels
  fontWeight: 400 | 500 | 600 | 700
  lineHeight: TPixels
}

export interface ITheme {
  colors: {
    text: Record<'default' | 'muted', THexColor>
    border: Record<'default', THexColor>
    background: Record<'page' | 'surface' | 'desk', THexColor>
    accent: Record<'default' | 'soft' | 'border', THexColor>
    success: Record<'default' | 'soft', THexColor>
    error: Record<'default' | 'soft', THexColor>
    warning: Record<'default' | 'soft', THexColor>
  }
  spacing: Record<TSpacing, TPixels>
  radii: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full', TPixels>
  shadows: Record<'page' | 'menu', string>
  zIndexes: Record<'field' | 'menu', number>
  transitions: { default: { duration: string; easing: string } }
  typography: Record<TTypographyVariant, ITypographyVariant>
}
