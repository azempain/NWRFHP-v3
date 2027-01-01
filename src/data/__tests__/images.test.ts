import { existsSync, readdirSync, readFileSync } from 'fs'
import { join } from 'path'

const sourceFiles = readdirSync('src', { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.(tsx?|css)$/.test(file) && !file.includes('__tests__'))
  .map((file) => join('src', file))

it('references only images that exist in public', () => {
  const missing = sourceFiles.flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/["'(](\/(?:images|assets)\/[^"')]+)["')]/g)]
      .map(([, path]) => decodeURIComponent(path))
      .filter((path) => !existsSync(join('public', path)))
      .map((path) => `${file}: ${path}`)
  )

  expect(missing).toEqual([])
})
