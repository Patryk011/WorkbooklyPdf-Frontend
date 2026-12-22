export interface IZoomControlMessages {
  messages?: {
    zoomIn?: string
    zoomOut?: string
  }
}

export type TZoomControlMessageTexts = Required<NonNullable<IZoomControlMessages['messages']>>

export interface IZoomControlProps extends IZoomControlMessages {
  zoom: number
  onChange: (zoom: number) => void
}
