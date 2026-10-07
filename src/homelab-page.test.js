import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const source = readFileSync(fileURLToPath(new URL('./render.ts', import.meta.url)), 'utf8')
const labSection = source.match(/<section class="content-section window"[^>]*data-view="lab"[\s\S]*?<\/section>/)?.[0] ?? ''

test('home lab page opens on its infrastructure scene without the intro block', () => {
  assert.match(labSection, /aria-label="Home Lab infrastructure"/)
  assert.match(labSection, /renderHomelabScene\(\)/)
  assert.doesNotMatch(labSection, /A place to experiment|class="lab-list"|class="section-intro"/)
})
