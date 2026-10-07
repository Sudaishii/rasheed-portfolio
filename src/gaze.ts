const poses = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'] as const

/** The neutral pose is reserved for a pointer directly over the portrait. */
export function gazeDirection(x: number, y: number, rect: Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom' | 'width' | 'height'>): string {
  if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return 'center'
  const angle = Math.atan2(y - (rect.top + rect.height / 2), x - (rect.left + rect.width / 2))
  return poses[(Math.round(angle / (Math.PI / 4)) + 8) % 8]
}

export function startProfileGaze() {
  const portrait = document.querySelector<HTMLImageElement>('#profile-gaze')!
  const figure = document.querySelector<HTMLButtonElement>('#gaze-figure')!
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const loaded = new Set(['center'])
  let pointer: { x: number; y: number } | null = null
  let frame = 0
  const update = () => {
    frame = 0
    if (!portrait.getClientRects().length) return
    const next = motion.matches || !pointer ? 'center' : gazeDirection(pointer.x, pointer.y, portrait.getBoundingClientRect())
    if (!loaded.has(next) || portrait.dataset.direction === next) return
    portrait.src = `/gaze/${next}.webp`
    portrait.dataset.direction = next
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
  for (const pose of poses) {
    const image = new Image()
    image.onload = () => { loaded.add(pose); schedule() }
    image.src = `/gaze/${pose}.webp`
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return
    pointer = { x: event.clientX, y: event.clientY }
    schedule()
  }, { passive: true })
  document.addEventListener('pointerdown', event => {
    pointer = { x: event.clientX, y: event.clientY }
    schedule()
  }, { passive: true })
  // Clear the last pointer position when it leaves the page or the window loses focus.
  document.addEventListener('pointerout', event => {
    if (event.relatedTarget) return
    pointer = null
    schedule()
  })
  window.addEventListener('blur', () => {
    pointer = null
    schedule()
  })
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  window.addEventListener('hashchange', schedule)
  motion.addEventListener('change', schedule)

  figure.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch' && !motion.matches) figure.dataset.running = 'on'
  })
  figure.addEventListener('pointerleave', () => { delete figure.dataset.running })
  figure.addEventListener('click', () => {
    if (motion.matches) return
    figure.getAnimations().forEach(animation => { if (animation.id === 'pet-jump') animation.cancel() })
    const jump = figure.animate([
      { transform: 'translateY(0)', offset: 0 },
      { transform: 'translateY(2px) scaleY(.96)', offset: .12 },
      { transform: 'translateY(-15px)', offset: .42 },
      { transform: 'translateY(0)', offset: .78 },
      { transform: 'translateY(-3px)', offset: .9 },
      { transform: 'translateY(0)', offset: 1 },
    ], { duration: 520, easing: 'cubic-bezier(.23,1,.32,1)' })
    jump.id = 'pet-jump'
  })
  motion.addEventListener('change', () => {
    if (!motion.matches) return
    delete figure.dataset.running
    figure.getAnimations().forEach(animation => animation.cancel())
  })
}
