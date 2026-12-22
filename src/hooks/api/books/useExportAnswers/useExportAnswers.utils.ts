export const toBackupFileName = (bookTitle: string, date: Date) => {
  const slug = bookTitle
    .toLowerCase()
    .replaceAll('ł', 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${slug || 'book'}-${date.toLocaleDateString('sv')}.json`
}
