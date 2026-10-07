const wait = (ms: number) => new Promise<void>(resolve => window.setTimeout(resolve, ms))

export async function startIntro() {
  const heading = document.querySelector<HTMLElement>('#home-heading')!
  if (location.hash && location.hash !== '#home') return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const intro = document.createElement('div')
  intro.className = 'boot-screen'
  intro.innerHTML = `<div class="boot-tty"><div class="boot-window-title"><span class="boot-window-icon" aria-hidden="true">▣</span><span>terminal</span><span class="boot-window-path">~/portfolio</span><span class="boot-status" data-state="idle"><i aria-hidden="true"></i><span>idle</span></span></div><div class="boot-window-content"><div class="boot-command"><span class="boot-prompt">portfolio:~$</span> <span class="boot-typed"></span><span class="boot-cursor" aria-hidden="true">▌</span></div><div class="boot-identity" hidden><strong class="boot-output">Rasheed Tapales</strong><div class="boot-return"><span class="boot-prompt">portfolio:~$</span> <span class="boot-cursor" aria-hidden="true">▌</span></div></div></div></div>`
  document.body.append(intro)
  document.body.classList.add('booting')
  const app = document.querySelector<HTMLElement>('#app')!
  app.inert = true
  intro.querySelector('.boot-tty')!.animate([
    { opacity: 0, transform: 'translateY(6px)' },
    { opacity: 1, transform: 'translateY(0)' },
  ], { duration: 280, easing: 'cubic-bezier(.23,1,.32,1)' })
  const typed = intro.querySelector<HTMLElement>('.boot-typed')!
  const identity = intro.querySelector<HTMLElement>('.boot-identity')!
  const output = intro.querySelector<HTMLElement>('.boot-output')!
  const status = intro.querySelector<HTMLElement>('.boot-status')!
  const setStatus = (state: string) => {
    status.dataset.state = state
    status.querySelector('span')!.textContent = state
  }
  let cancelled = false
  let flyer: HTMLElement | null = null
  let flight: Animation | null = null
  const finish = () => {
    if (cancelled) return
    cancelled = true
    flight?.cancel()
    flyer?.remove()
    intro.remove()
    document.body.classList.remove('booting', 'boot-heading-landed')
    app.inert = false
    window.removeEventListener('hashchange', finish)
    window.removeEventListener('pagehide', finish)
    window.removeEventListener('resize', finish)
  }
  window.addEventListener('hashchange', finish)
  window.addEventListener('pagehide', finish)
  window.addEventListener('resize', finish)

  // The typo is brief and readable: whom → who → whoami.
  await wait(390)
  if (cancelled) return
  setStatus('typing')
  for (const char of 'whom') {
    if (cancelled) return
    intro.dataset.typing = 'on'
    typed.textContent += char
    if (char === 'm') delete intro.dataset.typing
    await wait(char === 'm' ? 540 : 155)
  }
  if (cancelled) return
  intro.dataset.typing = 'on'
  typed.textContent = 'who'
  await wait(285)
  for (const char of 'ami') {
    if (cancelled) return
    typed.textContent += char
    await wait(155)
  }
  if (cancelled) return
  delete intro.dataset.typing
  await wait(360)
  if (cancelled) return
  intro.querySelector('.boot-command .boot-cursor')?.remove()
  setStatus('running')
  await wait(160)
  if (cancelled) return
  identity.hidden = false
  await Promise.race([document.fonts.ready, wait(700)])
  await wait(350)
  if (cancelled) return
  setStatus('ready')
  intro.querySelector('.boot-return')!.classList.add('is-ready')
  await wait(900)
  if (cancelled) return

  // Draw the copy at the destination size, then translate and scale it from
  // the terminal output. Only transform changes while it travels.
  const from = output.getBoundingClientRect()
  const to = heading.getBoundingClientRect()
  const sourceStyle = getComputedStyle(output)
  const targetStyle = getComputedStyle(heading)
  const scale = parseFloat(sourceStyle.fontSize) / parseFloat(targetStyle.fontSize)
  flyer = document.createElement('span')
  flyer.className = 'boot-flyer'
  flyer.textContent = output.textContent
  Object.assign(flyer.style, {
    left: `${to.left}px`, top: `${to.top}px`,
    fontFamily: targetStyle.fontFamily, fontSize: targetStyle.fontSize,
    fontWeight: targetStyle.fontWeight, lineHeight: targetStyle.lineHeight,
    letterSpacing: targetStyle.letterSpacing, color: sourceStyle.color,
  })
  document.body.append(flyer)
  output.style.visibility = 'hidden'
  intro.classList.add('boot-flight')
  const dx = from.left - to.left
  const dy = from.top - to.top
  flyer.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
  flight = flyer.animate([
    { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, color: sourceStyle.color, offset: 0 },
    { transform: 'translate(0, 0) scale(1)', color: targetStyle.color, offset: 1 },
  ], { duration: 1350, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'forwards' })
  await flight.finished.catch(() => {})
  if (cancelled) return
  // The page stays entirely covered until the name reaches the heading.
  document.body.classList.add('boot-heading-landed')
  intro.classList.add('boot-reveal')
  // Hold one opaque name while the shell fades in. Swap to the identical
  // real heading only after the reveal has settled, avoiding doubled text.
  await wait(1000)
  finish()
}
