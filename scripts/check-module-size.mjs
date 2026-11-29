import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

// AGENTS.md rule 1: one concern per file, 100 lines max.
const MAX_LINES = 100
const SRC = fileURLToPath(new URL('../src/', import.meta.url))
const SOURCE_EXTENSIONS = new Set(['.ts', '.tsx'])

function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return sourceFiles(path)
    return SOURCE_EXTENSIONS.has(entry.name.slice(entry.name.lastIndexOf('.')))
      ? [path]
      : []
  })
}

function lineCount(path) {
  const lines = readFileSync(path, 'utf8').split(/\r?\n/)
  return lines.at(-1) === '' ? lines.length - 1 : lines.length
}

const files = sourceFiles(SRC).map((path) => ({
  path: relative(fileURLToPath(new URL('..', import.meta.url)), path),
  lines: lineCount(path),
}))

const offenders = files
  .filter((file) => file.lines > MAX_LINES)
  .sort((a, b) => b.lines - a.lines)

if (offenders.length > 0) {
  console.error(`Module size limit exceeded (${MAX_LINES} lines):`)
  for (const file of offenders) {
    console.error(`  ${file.lines} lines  ${file.path}`)
  }
  console.error('Split these modules by responsibility. See AGENTS.md rule 1.')
  process.exit(1)
}

const largest = Math.max(0, ...files.map((file) => file.lines))
console.log(
  `Module size OK: ${files.length} files, largest ${largest} lines (limit ${MAX_LINES}).`,
)
