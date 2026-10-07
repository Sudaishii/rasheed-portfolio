import test from 'node:test'
import assert from 'node:assert/strict'
import { renderHomelabScene } from './homelab-scene.js'

test('home lab illustration exposes a labelled, accessible figure', () => {
  const scene = renderHomelabScene()
  assert.match(scene, /<svg\b[^>]*role="group"/)
  assert.match(scene, /aria-labelledby="homelab-art-title homelab-art-description"/)
  assert.match(scene, /id="homelab-art-title"/)
  assert.match(scene, /id="homelab-art-description"/)
})

test('home lab loads its indoor room with workers and four equipment areas', () => {
  const scene = renderHomelabScene()
  assert.match(scene, /isometric|bird.s-eye|overhead|top-down/i)
  assert.match(scene, /id="pixel-worker-inspecting"/)
  assert.match(scene, /id="pixel-worker-walking"/)
  assert.match(scene, /href="\/homelab\/pixel-room.webp"/)
  assert.equal((scene.match(/data-lab-zone=/g) ?? []).length, 4)
  assert.doesNotMatch(scene, /class="map-node|homelab-map-mobile__node/)
})

test('physical equipment identifies the network and homelab services', () => {
  const scene = renderHomelabScene()
  for (const service of ['Proxmox VE', 'Docker', 'Immich', 'Jellyfin', 'Minecraft']) {
    assert.ok(scene.includes(service), `The scene identifies ${service}`)
  }
  assert.match(scene, /Tailscale/)
  assert.match(scene, /id="lab-directory"/)
  assert.doesNotMatch(scene, /ONLINE|99\.\d+%|FAKE STATUS/i)
})

test('home lab illustration stays as one scalable scene on narrow screens', () => {
  const scene = renderHomelabScene()
  assert.match(scene, /class="homelab-infrastructure-map" viewBox=/)
  assert.doesNotMatch(scene, /homelab-map-mobile/)
})
