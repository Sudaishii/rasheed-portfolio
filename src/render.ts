import { renderHomelabScene } from './homelab-scene.js'
import { projects, tools, type Project } from './data'
import { siTailscale, siCloudflare, siNginxproxymanager, siDocker, siProxmox, siLinux, siN8n, siSupabase, siFacebook, siGithub } from 'simple-icons'

export const preview = (project: Project) => {
  const chrome = '<div class="mini-chrome"><i></i><i></i><i></i></div>'
  if (project.preview === 'agri') return `<div class="preview preview--agri preview--screenshot" aria-hidden="true">${chrome}<img src="/projects/agrilink-real.webp" alt="" loading="lazy" decoding="async" /></div>`
  if (project.preview === 'split') return `<div class="preview preview--unavailable"><strong>BillSplit</strong><span>UI preview not yet available</span></div>`
  if (project.preview === 'karaoke') return `<div class="preview preview--screenshot">${chrome}<img src="/projects/karaoke.webp" alt="Snezhy Karaoke landing page" loading="lazy" decoding="async" /></div>`
  return `<div class="preview preview--unavailable"><strong>Home Lab</strong><span>UI preview not yet available</span></div>`
}

const brandIcons: Record<string, { path: string; hex: string }> = {
  Tailscale: siTailscale,
  Cloudflare: siCloudflare,
  'Nginx Proxy Manager': siNginxproxymanager,
  Docker: siDocker,
  'Proxmox VE': siProxmox,
  Linux: siLinux,
  n8n: siN8n,
  Supabase: siSupabase,
  GitHub: siGithub,
  Facebook: siFacebook,
}
const toolIcon = (name: string) => {
  if (name === 'NetBird') return '<img class="tool-logo" src="/icons/netbird.svg" alt="" />'
  if (name === 'OpenClaw') return '<img class="tool-logo" src="/icons/openclaw.svg" alt="" />'
  if (name === 'Hermes Agent') return '<span class="tool-mask" style="--tool-logo:url(/icons/nousresearch.svg)" aria-hidden="true"></span>'
  if (name === 'Codex') return '<span class="tool-mask" style="--tool-logo:url(/icons/codex.svg)" aria-hidden="true"></span>'
  const brand = brandIcons[name]
  return `<svg class="tool-brand ${name === 'Tailscale' ? 'tool-brand--adaptive' : ''}" viewBox="0 0 24 24" fill="currentColor" style="color:#${brand.hex}" aria-hidden="true"><path d="${brand.path}" /></svg>`
}
export const icon = (name: string) => `<i data-lucide="${name}" aria-hidden="true"></i>`

export const renderPortfolio = () => `
  <header class="topbar"><a class="topbar-mark" href="#home" aria-label="Rasheed Tapales, home"><img src="/brand-light.svg" alt="" /></a><span class="topbar-path">portfolio / <span id="current-section">home</span></span><span class="topbar-place">Cebu, PH <span class="topbar-clock" id="clock"></span></span></header>
  <div class="layout">
    <aside class="sidebar" aria-label="Profile and navigation">
      <div class="sidebar-top">
        <div class="portrait"><img src="/profile.jpeg" alt="Portrait of Rasheed Tapales" /></div>
        <div class="socials" aria-label="Social links">
          <a class="social" href="https://www.facebook.com/snezhyhaschwalth/" target="_blank" rel="noopener noreferrer" aria-label="Rasheed Tapales on Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${siFacebook.path}" /></svg></a>
          <button class="social social--unlinked" type="button" disabled aria-label="LinkedIn link coming soon" title="LinkedIn link coming soon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg></button>
          <button class="social social--unlinked" type="button" disabled aria-label="GitHub link coming soon" title="GitHub link coming soon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${siGithub.path}" /></svg></button>
          <button class="social theme-toggle" id="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">${icon('moon')}</button>
        </div>
        <p class="sidebar-name">Rasheed Tapales</p><p class="sidebar-handle">@snzhyOps</p><p class="sidebar-role">IT student</p>
      </div>
      <nav class="side-nav" aria-label="Sections">
        <a href="#home" class="active" data-section="home"><span aria-hidden="true">${icon('home')}</span>Home</a>
        <a href="#projects" data-section="projects"><span aria-hidden="true">${icon('folder')}</span>Projects</a>
        <a href="#about" data-section="about"><span aria-hidden="true">${icon('user-round')}</span>About</a>
        <a href="#lab" data-section="lab"><span aria-hidden="true">${icon('server')}</span>Home Lab</a>
        <a href="#contact" data-section="contact"><span aria-hidden="true">${icon('send')}</span>Contact</a>
      </nav>
      <p class="sidebar-foot">© <span id="year">${new Date().getFullYear()}</span> Rasheed Tapales</p>
    </aside>

    <main class="main" id="main-content" data-page="home">
      <div class="home-page" id="home" data-view="home">
      <section class="window home-window" aria-labelledby="home-heading"><div class="window-title"><span class="folder-glyph" aria-hidden="true">${icon('folder')}</span>home</div><div class="home-inner"><button class="gaze-figure" id="gaze-figure" type="button" aria-label="Make Rasheed’s character jump"><img class="gaze-body" src="/gaze/body.webp" alt="" width="110" height="135" /><img class="gaze-body gaze-body--run gaze-body--run-left" src="/gaze/run-left.webp" alt="" width="110" height="135" /><img class="gaze-body gaze-body--run gaze-body--run-right" src="/gaze/run-right.webp" alt="" width="110" height="135" /><img id="profile-gaze" class="profile-gaze" src="/gaze/center.webp" data-direction="center" width="180" height="180" alt="Stylized portrait of Rasheed that looks toward the cursor" draggable="false" /></button><p class="eyebrow home-prompt"><span class="prompt-user">portfolio</span>:~$ whoami</p><h1 id="home-heading">Rasheed Tapales</h1><p class="home-lede">I build web and mobile apps, create automations, and learn networking in my homelab.</p><a class="text-link" href="#projects">Explore my work <span aria-hidden="true">${icon('arrow-right')}</span></a></div></section>

      <section class="window tools-window" aria-labelledby="tools-heading"><div class="window-title"><span class="folder-glyph" aria-hidden="true">${icon('folder')}</span><h2 id="tools-heading">tools / skills</h2></div><div class="tools-viewport"><div class="tools-track">${[0, 1].map(() => `<ul class="tools-list" aria-hidden="true">${tools.map(t=>`<li><span class="tool-mark">${toolIcon(t.name)}</span><span>${t.name}</span></li>`).join('')}</ul>`).join('')}</div></div><ul class="tools-semantic sr-only">${tools.map(t=>`<li>${t.name}</li>`).join('')}</ul></section>

      <div class="home-lower">
        <section class="window projects-window" aria-labelledby="projects-heading" role="link" tabindex="0" aria-label="View all projects"><div class="window-title"><span class="folder-glyph" aria-hidden="true">${icon('folder')}</span><h2 id="projects-heading">selected projects</h2><span class="projects-open-cue" aria-hidden="true">${icon('arrow-up-right')}</span></div><div class="project-carousel" id="project-carousel"><div class="projects-track" id="projects-track">${[0, 1].map((copy) => `<div class="projects-strip" ${copy ? 'aria-hidden="true"' : ''}>${projects.map(project => `<article class="project-card">${preview(project)}<div class="project-text"><strong>${project.title}</strong><small>${project.short}</small></div></article>`).join('')}</div>`).join('')}</div></div></section>
        <section class="window focus-window" aria-labelledby="focus-heading"><div class="window-title"><span class="folder-glyph" aria-hidden="true">${icon('folder')}</span><h2 id="focus-heading">current focus</h2></div><div class="focus-content"><div class="focus-row"><span class="focus-label">BUILDING</span><h3>Web &amp; mobile apps</h3><p>Turning everyday problems into projects I can learn from.</p></div><div class="focus-row"><span class="focus-label">EXPLORING</span><h3>Networks &amp; homelab</h3><p>Linux, containers, and running my own services.</p></div><div class="focus-row"><span class="focus-label">NEXT</span><h3>Cisco / CCNA</h3><p>A certification goal as I keep learning networking.</p></div><div class="focus-credential"><span>TESDA NC II</span><small>earned</small></div></div></section>
      </div>

      </div>
      <section class="content-section window projects-page" id="projects" data-view="projects" aria-labelledby="all-projects-heading"><div class="window-title"><span class="folder-glyph" aria-hidden="true">${icon('folder')}</span>projects</div><div class="project-explorer"><header class="explorer-heading"><p class="home-prompt">~/portfolio/projects</p><h2 id="all-projects-heading">Projects</h2><p>Open a project to view its interface and details.</p></header><div class="project-tree"><details open class="project-root"><summary>${icon('folder')}<span>Projects</span></summary><div class="root-branches">${[{name:'School Projects',items:[0,1]},{name:'Personal Projects',items:[2]}].map(group => `<details open class="project-folder"><summary>${icon('folder')}<span>${group.name}</span><small>${group.items.length}</small></summary><div class="folder-files">${group.items.map(index => `<button type="button" class="project-file" data-project="${index}" aria-haspopup="dialog">${icon('file-code')}<span>${index === 1 ? 'BillSplit' : projects[index].title}</span><small>${projects[index].kind}</small>${icon('arrow-up-right')}</button>`).join('')}</div></details>`).join('')}</div></details></div><footer class="explorer-footer">2 folders · 3 projects</footer></div></section>

      <section class="content-section window about-properties" id="about" data-view="about" aria-label="About"><div class="window-title">${icon('user-round')} About</div><div class="properties-body"><div class="properties-tabs" role="tablist" aria-label="About sections">${['Overview','Tools','Credentials'].map((name,i)=>`<button id="about-tab-${i}" role="tab" aria-selected="${i===0}" aria-controls="about-panel-${i}" tabindex="${i===0?0:-1}">${name}</button>`).join('')}</div><div class="properties-surface"><section id="about-panel-0" role="tabpanel" aria-labelledby="about-tab-0"><p class="property-label">PERSONAL PROFILE</p><h2>Rasheed Tapales</h2><p class="properties-intro">I build web and mobile apps, create automations, and learn networking in my homelab.</p><dl class="profile-facts"><div><dt>Education</dt><dd>BS Information Technology</dd></div><div><dt>School</dt><dd>St. Cecilia’s College–Cebu</dd></div><div><dt>Based in</dt><dd>San Fernando, Cebu, Philippines</dd></div><div><dt>Interests</dt><dd>Development, automation, networking</dd></div></dl><div class="properties-note"><p class="property-label">CURRENTLY EXPLORING</p><p>Linux, containers, and self-hosted services.</p></div></section><section id="about-panel-1" role="tabpanel" aria-labelledby="about-tab-1" hidden><p class="property-label">TOOLS &amp; PRACTICE</p><h2>What I work with</h2>${[{title:'Development',description:'Building web and mobile applications.',names:['Supabase','Codex']},{title:'Automation',description:'Connecting tools and simplifying repeat tasks.',names:['n8n','Hermes Agent','OpenClaw']},{title:'Networking & homelab',description:'Running services and learning how systems connect.',names:['Linux','Docker','Proxmox VE','Tailscale','Cloudflare','NetBird','Nginx Proxy Manager']}].map(group=>`<div class="property-tool-group"><h3>${group.title}</h3><p>${group.description}</p><div class="property-tools">${group.names.map(name=>`<span>${toolIcon(name)}<span>${name}</span></span>`).join('')}</div></div>`).join('')}</section><section id="about-panel-2" role="tabpanel" aria-labelledby="about-tab-2" hidden><p class="property-label">QUALIFICATIONS</p><h2>Credentials &amp; next steps</h2><div class="property-qualification"><div><h3>TESDA NC II</h3><p>Technical Education and Skills Development Authority</p><small>Exact qualification details to be added.</small></div><span class="qualification-state">Earned</span></div><div class="property-qualification"><div><h3>CCNA</h3><p>Cisco Certified Network Associate</p><small>A future certification goal.</small></div><span class="qualification-state">Planned</span></div></section></div></div><div class="properties-status">Profile / <span id="about-section-status">Overview</span></div></section>

      <section class="content-section window" id="lab" data-view="lab" aria-label="Home Lab infrastructure"><div class="window-title"><span class="folder-glyph" aria-hidden="true">${icon('folder')}</span>home lab</div><div class="section-content section-content--lab">${renderHomelabScene()}</div></section>

      <section class="content-section window" id="contact" data-view="contact" aria-labelledby="contact-heading"><div class="window-title"><span class="folder-glyph" aria-hidden="true">${icon('folder')}</span>contact</div><div class="section-content"><p class="eyebrow"><span class="olive-square"></span> CONTACT</p><h2 id="contact-heading">Get in touch.</h2><p class="section-intro">For a project, a question, or a conversation about building things.</p><div class="contact-bento"><button type="button" class="contact-card contact-card--email" id="copy-email-btn"><div class="contact-icon">${icon('send')}</div><div class="contact-details"><strong>Email</strong><span>tapalesrasheed123@gmail.com</span></div><div class="contact-action"><span id="copy-status">Copy</span></div></button><a href="https://github.com/Sudaishii" target="_blank" rel="noopener" class="contact-card"><div class="contact-icon">${toolIcon('GitHub')}</div><div class="contact-details"><strong>GitHub</strong><span>@Sudaishii</span></div><div class="contact-action">${icon('arrow-up-right')}</div></a><a href="https://www.facebook.com/snezhyhaschwalth/" target="_blank" rel="noopener" class="contact-card"><div class="contact-icon">${toolIcon('Facebook')}</div><div class="contact-details"><strong>Facebook</strong><span>Rasheed Tapales</span></div><div class="contact-action">${icon('arrow-up-right')}</div></a></div></div></section>
    </main>
  </div>
  <footer class="statusbar"><span class="status-title">${icon('folder')} Portfolio / Rasheed Tapales</span><span class="footer-note">Still sane?</span></footer>
  <dialog id="project-dialog" aria-labelledby="dialog-title"><div class="dialog-title"><span>${icon('folder')} &nbsp; project details</span><button type="button" id="close-dialog" aria-label="Close project details">${icon('x')}</button></div><div class="dialog-body"><div id="dialog-preview"></div><h2 id="dialog-title"></h2><p id="dialog-kind"></p><p id="dialog-detail"></p></div></dialog>
`

