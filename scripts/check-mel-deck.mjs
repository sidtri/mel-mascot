#!/usr/bin/env node
// The Mel deck keeps layout config in the global headmatter `defaults` block.
// Prettier and markdownlint both insert blank lines around *per-slide*
// frontmatter blocks, which makes Slidev render `layout: ...` as slide text.
// This guard fails fast if that pattern (or broken global frontmatter) returns.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const file = resolve(process.cwd(), 'mel-mascot.md')
const lines = readFileSync(file, 'utf8').split(/\r?\n/)
const errors = []

function fail(message) {
  errors.push(message)
}

if (lines[0] !== '---') {
  fail('file must start with a global frontmatter block')
} else {
  const close = lines.indexOf('---', 1)
  if (close === -1) {
    fail('global frontmatter is not closed')
  } else {
    const head = lines.slice(1, close)
    if (head.some((line) => line.trim() === '')) {
      fail('blank line inside global frontmatter')
    }
    if (!head.includes('defaults:')) {
      fail('global frontmatter must contain a defaults: block')
    }
    if (!head.some((line) => /^\s+layout:\s*default\s*$/.test(line))) {
      fail('defaults must set layout: default')
    }
    if (!head.some((line) => /^\s+class:\s*mel-deck\s*$/.test(line))) {
      fail('defaults must set class: mel-deck')
    }

    const body = lines.slice(close + 1)
    const separators = body.filter((line) => line === '---').length
    if (separators < 1) {
      fail('no slide separators found after the global frontmatter')
    }

    // Layout metadata must not appear as text on a slide. This catches both
    // tight per-slide frontmatter and formatter-broken frontmatter.
    body.forEach((line, index) => {
      if (/^(layout|class|theme|title|info|aspectRatio):/.test(line)) {
        const slide = body.slice(0, index + 1).filter((l) => l === '---').length + 2
        fail(`slide ${slide}: raw layout metadata found; use headmatter defaults instead of per-slide frontmatter`)
      }
    })

    if (errors.length === 0) {
      console.log(`Mel deck frontmatter OK (${separators + 1} slides, headmatter defaults)`)
    }
  }
}

if (errors.length > 0) {
  console.error('Mel deck frontmatter check failed:')
  for (const error of errors) console.error(`  - ${error}`)
  console.error('\nKeep layout config in the global defaults block. Do not add per-slide YAML frontmatter: Prettier and markdownlint break it on save.')
  process.exit(1)
}
