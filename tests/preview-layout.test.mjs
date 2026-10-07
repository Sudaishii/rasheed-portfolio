import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8')

test('AgriLink screenshot fills the bounded preview area', () => {
  const imageRule = css.match(/\.preview--screenshot>img\{([^}]*)\}/)?.[1] ?? ''

  assert.match(imageRule, /(?:^|;)flex:1(?:;|$)/)
  assert.match(imageRule, /(?:^|;)min-height:0(?:;|$)/)
  assert.match(imageRule, /(?:^|;)object-fit:cover(?:;|$)/)
})
