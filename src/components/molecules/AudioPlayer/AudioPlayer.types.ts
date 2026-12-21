export interface IMediaPlayerProps {
  id: string
  title: string
  src?: string
  onError: () => void
}
