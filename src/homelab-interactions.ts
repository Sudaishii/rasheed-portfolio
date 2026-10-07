import { labStations, labOverview, renderLabEntries } from './homelab-content.js'

export function startHomelabScene() {
  const root = document.querySelector<HTMLElement>('.homelab-diorama')
  if (!root) return () => {}
  const events = new AbortController()
  const on = { signal: events.signal }
  const viewport = root.querySelector<HTMLElement>('.lab-viewport')!
  const svg = root.querySelector<SVGSVGElement>('.homelab-infrastructure-map')!
  const zones = [...root.querySelectorAll<SVGGElement>('[data-lab-zone]')]
  const clear = root.querySelector<HTMLButtonElement>('[data-lab-clear]')!
  const hint = root.querySelector<HTMLElement>('.lab-scene-hint')!
  const zoomOut = root.querySelector<HTMLButtonElement>('[data-lab-zoom="out"]')!
  const zoomIn = root.querySelector<HTMLButtonElement>('[data-lab-zoom="in"]')!
  const reset = root.querySelector<HTMLButtonElement>('[data-lab-zoom="reset"]')!
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const compact = matchMedia('(max-width: 1100px)')
  const directory = root.querySelector<HTMLElement>('.lab-directory')!
  const directoryList = root.querySelector<HTMLElement>('.lab-directory-list')!
  const directoryNav = root.querySelector<HTMLElement>('.lab-directory-nav')!
  let selected = ''
  let directoryPage = 0, pageSize = 4
  let zoom = 1
  let pan = { x: 0, y: 0 }
  let drag: { id: number; x: number; y: number; panX: number; panY: number; moved: boolean } | null = null
  let ignoreClick = false
  let cameraAnimation: Animation | null = null

  function showPanel(panel: 'room' | 'stack') {
    root!.dataset.labPanel = panel
    root!.querySelectorAll<HTMLButtonElement>('[data-lab-show]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.labShow === panel)))
  }
  function renderDirectory() {
    const station = labStations[selected]
    const total = station?.items.length ?? Object.keys(labStations).length
    directoryPage = Math.min(directoryPage, Math.max(0, Math.ceil(total / pageSize) - 1))
    directoryList.innerHTML = renderLabEntries(selected, directoryPage, pageSize)
    directoryList.setAttribute('aria-label', station ? `${station.name} stack` : 'Lab stations')
    root!.querySelector('[data-lab-range]')!.textContent = `${directoryPage*pageSize+1}–${Math.min((directoryPage+1)*pageSize,total)} / ${total} ${station ? 'entries' : 'stations'}`
    root!.querySelector<HTMLButtonElement>('[data-lab-page="previous"]')!.disabled = directoryPage === 0
    root!.querySelector<HTMLButtonElement>('[data-lab-page="next"]')!.disabled = (directoryPage+1)*pageSize >= total
  }
  function select(id: string, reveal = true) {
    selected = id
    directoryPage = 0
    const station = labStations[selected]
    zones.forEach(zone => zone.setAttribute('aria-pressed', String(zone.dataset.labZone === selected)))
    directoryNav.querySelectorAll<HTMLButtonElement>('[data-lab-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.labChoice === selected)))
    root!.querySelector('[data-lab-index]')!.textContent = station?.index ?? '~/lab'
    root!.querySelector('[data-lab-name]')!.textContent = station?.name ?? '4 areas · 1 home lab'
    root!.querySelector('[data-lab-description]')!.textContent = station?.summary ?? 'A place to build, host and experiment.'
    root!.querySelector('[data-lab-directory-title]')!.textContent = station?.name ?? labOverview.name
    root!.querySelector('[data-lab-directory-kind]')!.textContent = station?.kind ?? labOverview.kind
    root!.querySelector('[data-lab-directory-description]')!.textContent = station?.description ?? labOverview.description
    clear.hidden = !selected
    if (compact.matches && reveal) showPanel('stack')
    renderDirectory()
  }

  zones.forEach(zone => {
    zone.addEventListener('click', () => {
      if (!ignoreClick) {
        select(zone.dataset.labZone!)
        if (compact.matches) directoryNav.querySelector<HTMLButtonElement>(`[data-lab-choice="${selected}"]`)?.focus({ preventScroll: true })
      }
    }, on)
    zone.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        select(zone.dataset.labZone!)
        if (compact.matches) directoryNav.querySelector<HTMLButtonElement>(`[data-lab-choice="${selected}"]`)?.focus({ preventScroll: true })
      }
    }, on)
  })
  clear.addEventListener('click', () => {
    const previous = zones.find(zone => zone.dataset.labZone === selected)
    select('', false)
    if (compact.matches) directoryNav.querySelector<HTMLButtonElement>('[data-lab-choice=""]')?.focus({ preventScroll: true })
    else previous?.focus({ preventScroll: true })
  }, on)
  directory.addEventListener('click', event => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button')
    if (!button) return
    if (button.hasAttribute('data-lab-choice')) {
      select(button.dataset.labChoice!)
      directoryNav.querySelector<HTMLButtonElement>(`[data-lab-choice="${selected}"]`)?.focus({ preventScroll: true })
    } else if (button.hasAttribute('data-lab-page')) {
      directoryPage += button.dataset.labPage === 'next' ? 1 : -1
      renderDirectory()
    }
  }, on)
  root.querySelectorAll<HTMLButtonElement>('[data-lab-show]').forEach(button => button.addEventListener('click', () => showPanel(button.dataset.labShow as 'room' | 'stack'), on))

  function clampPan() {
    const bounds = viewport.getBoundingClientRect()
    const maxX = bounds.width * (zoom - 1) / 2
    const maxY = bounds.height * (zoom - 1) / 2
    pan.x = Math.max(-maxX, Math.min(maxX, pan.x))
    pan.y = Math.max(-maxY, Math.min(maxY, pan.y))
  }
  function camera(animate = false) {
    clampPan()
    const before = getComputedStyle(svg).transform
    const after = `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
    cameraAnimation?.cancel()
    svg.style.transform = after
    if (animate && !reduced.matches) cameraAnimation = svg.animate([{ transform: before }, { transform: after }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' })
    viewport.dataset.zoomed = String(zoom > 1)
    root!.querySelector('[data-lab-zoom-value]')!.textContent = `${Math.round(zoom * 100)}%`
    zoomOut.disabled = zoom <= 1
    zoomIn.disabled = zoom >= 2
    hint.textContent = zoom > 1 ? 'Drag to explore · select equipment' : 'Select equipment to explore the stack'
  }
  zoomOut.addEventListener('click', event => { zoom = Math.max(1, zoom - .25); camera(event.detail > 0) }, on)
  zoomIn.addEventListener('click', event => { zoom = Math.min(2, zoom + .25); camera(event.detail > 0) }, on)
  reset.addEventListener('click', event => { zoom = 1; pan = { x: 0, y: 0 }; camera(event.detail > 0) }, on)
  viewport.addEventListener('pointerdown', event => {
    ignoreClick = false
    if (zoom <= 1 || !event.isPrimary || event.button !== 0) return
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y, moved: false }
  }, on)
  viewport.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) < 5) return
    if (!drag.moved) viewport.setPointerCapture(event.pointerId)
    drag.moved = true
    viewport.dataset.dragging = 'true'
    pan = { x: drag.panX + dx, y: drag.panY + dy }
    camera()
  }, on)
  function endDrag() {
    if (!drag) return
    ignoreClick = drag.moved
    if (viewport.hasPointerCapture(drag.id)) viewport.releasePointerCapture(drag.id)
    drag = null
    delete viewport.dataset.dragging
  }
  viewport.addEventListener('pointerup', endDrag, on)
  viewport.addEventListener('pointercancel', endDrag, on)
  viewport.addEventListener('lostpointercapture', endDrag, on)
  viewport.addEventListener('pointerleave', () => { if (!drag?.moved) drag = null }, on)
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const previous = zones.find(zone => zone.dataset.labZone === selected)
      const focusInPanel = directory.contains(document.activeElement) || document.activeElement === clear
      select('', false); showPanel('room'); zoom = 1; pan = { x: 0, y: 0 }; camera()
      if (focusInPanel) {
        if (previous) previous.focus({ preventScroll: true })
        else root!.querySelector<HTMLButtonElement>('[data-lab-show="room"]')?.focus({ preventScroll: true })
      }
    }
  }, on)

  // Travel through the open aisle, pause to inspect, and return. No teleports.
  const route = [
    { x: 0, y: 0, duration: 1600 },
    { x: 610, y: 0, duration: 13800 },
    { x: 610, y: 0, duration: 2100 },
    { x: 0, y: 0, duration: 13800 },
  ]
  const cycle = route.reduce((total, point) => total + point.duration, 0)
  const walker = root.querySelector<SVGGElement>('#pixel-worker-walking')!
  const travel = walker.querySelector<SVGGElement>('.worker-travel')!
  const facing = walker.querySelector<SVGGElement>('.worker-facing')!
  let frame = 0, elapsed = 0, previousTime = 0, inView = false
  function renderWorker(time: number) {
    let remaining = time % cycle
    let start = { x: 0, y: 0 }
    for (const destination of route) {
      if (remaining <= destination.duration) {
        const t = remaining / destination.duration
        const dx = destination.x - start.x, dy = destination.y - start.y
        const moving = dx !== 0 || dy !== 0
        travel.style.transform = `translate(${start.x + dx * t}px, ${start.y + dy * t}px)`
        const state = String(moving)
        if (walker.dataset.walking !== state) walker.dataset.walking = state
        if (moving) facing.setAttribute('transform', dx < 0 ? 'scale(-1 1)' : 'scale(1 1)')
        break
      }
      remaining -= destination.duration
      start = destination
    }
  }
  function tick(time: number) {
    if (previousTime) elapsed += Math.min(time - previousTime, 50)
    previousTime = time
    renderWorker(elapsed)
    frame = requestAnimationFrame(tick)
  }
  function updateMotion() {
    const running = inView && !document.hidden && !root!.closest('[hidden]') && !reduced.matches
    root!.dataset.running = String(running)
    cancelAnimationFrame(frame)
    previousTime = 0
    if (running) frame = requestAnimationFrame(tick)
    else if (reduced.matches) { elapsed = 0; renderWorker(0) }
  }
  const observer = new IntersectionObserver(entries => {
    inView = entries.some(entry => entry.isIntersecting)
    updateMotion()
  }, { threshold: .01 })
  observer.observe(viewport)
  const resize = new ResizeObserver(() => camera())
  resize.observe(viewport)
  const directoryResize = new ResizeObserver(() => {
    const available = directoryList.clientHeight
    if (!available) return
    const next = Math.min(4, Math.max(1, Math.floor(available / 92)))
    if (next !== pageSize) { pageSize = next; renderDirectory() }
  })
  directoryResize.observe(directoryList)
  document.addEventListener('visibilitychange', updateMotion, on)
  window.addEventListener('hashchange', updateMotion, on)
  reduced.addEventListener('change', updateMotion, on)
  camera()
  renderDirectory()
  renderWorker(0)
  updateMotion()
  return () => {
    events.abort()
    observer.disconnect()
    resize.disconnect()
    directoryResize.disconnect()
    cancelAnimationFrame(frame)
    cameraAnimation?.cancel()
  }
}
