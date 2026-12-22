import { toPageSize } from '@/utils/toPageSize/toPageSize'

import { PdfCanvas } from './PdfCanvas/PdfCanvas'
import { designZoom } from './PdfSheet.consts'
import type { IPdfSheetProps } from './PdfSheet.types'

import styles from './PdfSheet.module.scss'

export const PdfSheet = ({ children, pdfPage, zoom }: IPdfSheetProps) => (
  <div aria-busy={!pdfPage} className={styles.pdfSheet} style={toPageSize(pdfPage, zoom)}>
    {pdfPage && (
      <>
        <PdfCanvas pdfPage={pdfPage} scale={zoom / 100} />
        <div className={styles.fields} style={{ ...toPageSize(pdfPage, designZoom), zoom: zoom / designZoom }}>
          {children}
        </div>
      </>
    )}
  </div>
)
