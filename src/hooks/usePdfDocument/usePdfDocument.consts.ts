import { GlobalWorkerOptions } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url&no-inline'

GlobalWorkerOptions.workerSrc = workerUrl

const root = `${import.meta.env.BASE_URL}pdfjs`

export const pdfAssetUrls = {
  cMapUrl: `${root}/cmaps/`,
  iccUrl: `${root}/iccs/`,
  standardFontDataUrl: `${root}/standard_fonts/`,
  wasmUrl: `${root}/wasm/`,
}
