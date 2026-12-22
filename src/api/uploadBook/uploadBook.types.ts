export interface IUploadBookParams {
  config: File
  files: ReadonlyArray<File>
  signal: AbortSignal
  onProgress: (sentBytes: number) => void
}
