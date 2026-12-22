import { readdir, rmdir } from 'node:fs/promises'
import { join } from 'node:path'

const root = 'test-results'

const listFolders = async (path: string) => {
  const entries = await readdir(path, { withFileTypes: true }).catch(() => [])
  return entries.filter((entry) => entry.isDirectory()).map(({ name }) => join(path, name))
}

const globalTeardown = async () => {
  const testFolders = await Promise.all((await listFolders(root)).map(listFolders))
  // rmdir removes only empty folders, so the ones with traces stay.
  await Promise.all(testFolders.flat().map((folder) => rmdir(folder).catch(() => undefined)))
}

export default globalTeardown
