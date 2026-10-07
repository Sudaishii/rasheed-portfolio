type Particle = { x: number; y: number; vx: number; vy: number; glyph: string; age: number; collided: boolean }

export function startBinaryBackground(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')!
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const state = { enabled: !prefersReduced.matches }
  const particles: Particle[] = []
  let width = 0
  let height = 0
  let previousTime = 0
  let pixelRatio = 1

  const random = (min: number, max: number) => min + Math.random() * (max - min)
  const visibleBoxes = () => document.body.classList.contains('booting') ? [] : [...document.querySelectorAll<HTMLElement>('.window')].map(element => element.getBoundingClientRect())
  const reset = (particle: Particle) => {
    const boxes = visibleBoxes()
    for (let attempt = 0; attempt < 20; attempt++) {
      particle.x = random(0, width)
      particle.y = random(0, height)
      if (!boxes.some(box => particle.x > box.left - 10 && particle.x < box.right + 10 && particle.y > box.top - 10 && particle.y < box.bottom + 10)) break
    }
    particle.vx = random(-34, 34)
    particle.vy = random(-29, 29)
    particle.glyph = Math.random() > .5 ? '1' : '0'
    particle.age = 0
    particle.collided = false
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    pixelRatio = dpr
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    particles.length = 0
    const count = Math.min(72, Math.max(35, Math.round(width * height / 22000)))
    for (let index = 0; index < count; index++) {
      const particle: Particle = { x: 0, y: 0, vx: 0, vy: 0, glyph: '0', age: 0, collided: false }
      reset(particle)
      particles.push(particle)
    }
  }

  const frame = (now: number) => {
    const dt = Math.min((now - previousTime) / 1000 || 0, .04)
    previousTime = now
    context.clearRect(0, 0, width, height)
    if (document.hidden) { requestAnimationFrame(frame); return }

    const boxes = visibleBoxes()
    context.font = '500 13px \"DM Mono\", ui-monospace, monospace'
    context.textAlign = 'center'
    const dark = document.documentElement.dataset.theme === 'dark'

    for (const particle of particles) {
      if (state.enabled) {
        const oldX = particle.x
        const oldY = particle.y
        particle.x += particle.vx * dt
        particle.y += particle.vy * dt
        particle.age += dt

        for (const box of boxes) {
          if (particle.x <= box.left - 3 || particle.x >= box.right + 3 || particle.y <= box.top - 3 || particle.y >= box.bottom + 3) continue
          if (oldY <= box.top - 3) { particle.y = box.top - 5; particle.vy = -random(25, 62) }
          else if (oldY >= box.bottom + 3) { particle.y = box.bottom + 5; particle.vy = random(25, 62) }
          else if (oldX <= box.left - 3) { particle.x = box.left - 5; particle.vx = -random(25, 62) }
          else if (oldX >= box.right + 3) { particle.x = box.right + 5; particle.vx = random(25, 62) }
          else { reset(particle); break }
          particle.vx += random(-20, 20)
          particle.vy += random(-20, 20)
          particle.collided = true
          break
        }
        if (particle.x > width + 10) particle.x = -8
        if (particle.x < -10) particle.x = width + 8
        if (particle.y > height + 10) particle.y = -8
        if (particle.y < -10) particle.y = height + 8
        if (particle.age > 35) reset(particle)
      }
      context.fillStyle = dark
        ? (particle.collided ? 'rgba(190, 200, 205, .75)' : 'rgba(190, 200, 205, .55)')
        : (particle.collided ? 'rgba(52, 72, 44, .78)' : 'rgba(52, 72, 44, .58)')
      context.fillText(particle.glyph, Math.round(particle.x * pixelRatio) / pixelRatio, Math.round(particle.y * pixelRatio) / pixelRatio)
    }
    requestAnimationFrame(frame)
  }

  window.addEventListener('resize', resize, { passive: true })
  prefersReduced.addEventListener('change', event => { state.enabled = !event.matches })
  resize()
  requestAnimationFrame(frame)
  return state
}
