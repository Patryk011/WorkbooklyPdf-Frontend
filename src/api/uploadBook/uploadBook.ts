import { getCreateBookUrl } from '@/api/generated/books/books'
import type { BookSummary } from '@/api/generated/model'
import { csrfHeader, csrfToken } from '@/api/request/request'
import { toApiError } from '@/api/request/request.utils'

import type { IUploadBookParams } from './uploadBook.types'

// fetch cannot report upload progress, so this one request uses XMLHttpRequest.
export const uploadBook = ({ config, files, onProgress, signal }: IUploadBookParams) =>
  new Promise<BookSummary>((resolve, reject) => {
    const body = new FormData()
    body.append('config', config)
    files.forEach((file) => body.append('files', file))

    const upload = new XMLHttpRequest()
    upload.upload.addEventListener('progress', ({ loaded }) => onProgress(loaded))
    upload.addEventListener('load', () => {
      if (upload.status >= 400) {
        reject(toApiError(upload.status, upload.responseText))
        return
      }
      resolve(JSON.parse(upload.responseText) as BookSummary)
    })
    upload.addEventListener('error', () => reject(new Error('Upload failed')))
    upload.addEventListener('abort', () => reject(new DOMException('Upload cancelled', 'AbortError')))
    signal.addEventListener('abort', () => upload.abort())

    upload.open('POST', getCreateBookUrl())
    upload.setRequestHeader(csrfHeader, csrfToken())
    upload.send(body)
  })
