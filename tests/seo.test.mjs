import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8')
const html = read('index.html')

test('built homepage exposes identity and portfolio content without JavaScript', () => {
  assert.match(html, /<h1[^>]*>Rasheed Tapales<\/h1>/)
  for (const text of ['I build web and mobile apps', 'AgriLink', 'San Fernando, Cebu', 'https://github.com/Sudaishii']) {
    assert.ok(html.includes(text), `Missing static content: ${text}`)
  }
})

test('homepage identifies its canonical URL and person with valid structured data', () => {
  assert.match(html, /<link rel="canonical" href="https:\/\/rasheedtapales\.com\/"/)
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
  assert.ok(json, 'Missing JSON-LD')
  const graph = JSON.parse(json)['@graph']
  const person = graph.find(item => item['@type'] === 'Person')
  assert.equal(person.name, 'Rasheed Tapales')
  assert.equal(person.url, 'https://rasheedtapales.com/')
  assert.ok(person.sameAs.includes('https://github.com/Sudaishii'))
  const page = graph.find(item => item['@type'] === 'ProfilePage')
  assert.equal(page.mainEntity['@id'], person['@id'])
})

test('build includes a crawlable sitemap and robots file', () => {
  for (const path of ['robots.txt', 'sitemap.xml']) assert.ok(existsSync(new URL(`../dist/${path}`, import.meta.url)), `Missing ${path}`)
  assert.match(read('robots.txt'), /Sitemap: https:\/\/rasheedtapales\.com\/sitemap\.xml/)
  assert.doesNotMatch(read('robots.txt'), /Disallow:\s*\/\s*(?:\n|$)/)
  assert.match(read('sitemap.xml'), /<loc>https:\/\/rasheedtapales\.com\/<\/loc>/)
  assert.doesNotMatch(read('sitemap.xml'), /#(?:projects|about|lab|contact)/)
})
