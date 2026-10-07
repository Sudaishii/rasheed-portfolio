import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8')

test('home content stays inside a bounded hero window', () => {
  assert.match(css, /\.home-window\{min-height:264px;min-width:0;overflow:hidden\}/)
  assert.match(css, /grid-template-rows:minmax\(300px,39fr\) 90px/)
})
