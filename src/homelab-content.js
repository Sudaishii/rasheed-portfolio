import { siTailscale, siCloudflare, siNginxproxymanager, siProxmox, siDocker, siLinux, siImmich, siJellyfin, siN8n } from 'simple-icons'

// Portfolio inventory, not live monitoring. Keep hosting facts separate from tool usage.
export const labStations = {
  network: {
    index: '01', name: 'Network & access', label: 'Network', kind: 'ACCESS LAYER',
    description: 'How I connect to the lab and route requests to its services.',
    summary: 'Tailscale · NetBird · Cloudflare · Nginx Proxy Manager',
    items: [
      { name: 'Tailscale', role: 'Private remote access', description: 'Connect devices through a private network.', brand: siTailscale, adaptive: true },
      { name: 'NetBird', role: 'Private networking', description: 'Manage peer connections between devices.', image: '/icons/netbird.svg' },
      { name: 'Cloudflare', role: 'External edge service', description: 'Tunnels for reaching services through a domain.', brand: siCloudflare },
      { name: 'Nginx Proxy Manager', role: 'Reverse proxy', description: 'Manage hostnames, routes, and HTTPS certificates.', brand: siNginxproxymanager },
    ],
  },
  compute: {
    index: '02', name: 'Compute & containers', label: 'Compute', kind: 'HOST & RUNTIME',
    description: 'The platforms I use to run systems and package services.',
    summary: 'Proxmox VE · Linux · Docker',
    items: [
      { name: 'Proxmox VE', role: 'Virtualization', description: 'Manage virtual machines and Linux containers.', brand: siProxmox },
      { name: 'Linux', role: 'Operating system', description: 'The environment for my servers and command-line work.', brand: siLinux },
      { name: 'Docker', role: 'Application containers', description: 'Package and run services with their dependencies.', brand: siDocker },
    ],
  },
  storage: {
    index: '03', name: 'Hosted services', label: 'Services', kind: 'SELF-HOSTING',
    description: 'Services I’ve worked with in my own lab.',
    summary: 'Immich · Jellyfin · Minecraft',
    items: [
      { name: 'Immich', role: 'Photos & video', description: 'Photo backups and a browsable personal gallery.', brand: siImmich },
      { name: 'Jellyfin', role: 'Media library', description: 'Organize and stream a personal media collection.', brand: siJellyfin },
      { name: 'Minecraft', role: 'Game server', description: 'Host a multiplayer world for players to join.', glyph: 'game' },
    ],
  },
  workstation: {
    index: '04', name: 'Build & automate', label: 'My workstation', kind: 'RASHEED’S WORKSTATION',
    description: 'Where I build apps and automate everyday tasks.',
    summary: 'n8n · Codex · Snezhy Karaoke',
    items: [
      { name: 'n8n', role: 'Workflow automation', description: 'Connect tools and automate repeat tasks.', brand: siN8n },
      { name: 'Codex', role: 'Development tool', description: 'Help build, debug, and improve my projects.', image: '/icons/codex.svg', adaptive: true },
      { name: 'Snezhy Karaoke', role: 'Project · In progress', description: 'A self-hosted karaoke queue with a phone songbook.', glyph: 'music' },
    ],
  },
}

export const labOverview = {
  name: 'Inside my homelab', kind: 'STACK & SERVICES',
  description: 'Select an area to see the tools I use and what they do.',
}

const escape = text => text.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))

function serviceIcon(item) {
  if (item.brand) return `<svg class="lab-service-logo${item.adaptive?' lab-service-logo--adaptive':''}" viewBox="0 0 24 24" style="color:#${item.brand.hex}" aria-hidden="true"><path fill="currentColor" d="${item.brand.path}"/></svg>`
  if (item.image) return `<img class="lab-service-logo${item.adaptive?' lab-service-logo--adaptive':''}" src="${item.image}" alt="" width="24" height="24"/>`
  return `<svg class="lab-service-logo lab-service-glyph" viewBox="0 0 24 24" aria-hidden="true">${item.glyph==='game'?'<path d="M6 7h12c2 0 3 2 3 4l1 7c0 2-2 3-4 1l-3-3H9l-3 3c-2 2-4 1-4-1l1-7c0-2 1-4 3-4Z"/><path d="M6 10v5m-2-2.5h4M16 11h.1M19 14h.1"/>':'<path d="M9 18V5l11-2v13M9 7l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>'}</svg>`
}

export function renderLabEntries(selected = '', page = 0, pageSize = 4) {
  const station = labStations[selected]
  if (station) return station.items.slice(page*pageSize,(page+1)*pageSize).map(item=>`<div class="lab-service-row" role="listitem">
    <span class="lab-service-icon">${serviceIcon(item)}</span><div><h3>${escape(item.name)}</h3><span class="lab-service-role">${escape(item.role)}</span><p>${escape(item.description)}</p></div>
  </div>`).join('')
  return Object.entries(labStations).slice(page*pageSize,(page+1)*pageSize).map(([id,station])=>`<div role="listitem"><button class="lab-directory-group" type="button" data-lab-choice="${id}" aria-label="Explore ${escape(station.name)}">
    <span class="lab-directory-number">${station.index}</span><span><strong>${escape(station.name)}</strong><small>${escape(station.summary)}</small></span><span class="lab-directory-arrow" aria-hidden="true">↗</span>
  </button></div>`).join('')
}

export function renderLabDirectory() {
  return `<aside class="lab-directory" id="lab-directory" aria-labelledby="lab-directory-heading">
    <header class="lab-directory-head"><span data-lab-directory-kind>${labOverview.kind}</span><h2 id="lab-directory-heading" data-lab-directory-title>${labOverview.name}</h2><p data-lab-directory-description>${labOverview.description}</p></header>
    <nav class="lab-directory-nav" aria-label="Lab stations"><button type="button" data-lab-choice="" aria-pressed="true">Overview</button>${Object.entries(labStations).map(([id,station])=>`<button type="button" data-lab-choice="${id}" aria-label="${escape(station.name)}" aria-pressed="false">${station.index}</button>`).join('')}</nav>
    <div class="lab-directory-list" role="list" aria-label="Stack directory">${renderLabEntries()}</div>
    <div class="lab-directory-pager"><span data-lab-range>4 stations</span><div><button type="button" data-lab-page="previous" aria-label="Previous entries" disabled>←</button><button type="button" data-lab-page="next" aria-label="Next entries" disabled>→</button></div></div>
  </aside>`
}
