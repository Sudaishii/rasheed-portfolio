export type Project = {
  title: string
  kind: string
  short: string
  detail: string
  preview: 'agri' | 'split' | 'lab' | 'karaoke'
}

export const projects: Project[] = [
  {
    title: 'AgriLink',
    kind: 'Mobile application · Capstone',
    short: 'A marketplace for a local agricultural cooperative.',
    detail: 'A mobile marketplace concept connecting cooperative farmers with nearby buyers. The project covers crop listings, market schedules, reservations, messaging, farmer verification, and image based crop search.',
    preview: 'agri',
  },
  {
    title: 'BillSplit',
    kind: 'Application concept',
    short: 'A way to keep shared bills and expenses organized.',
    detail: 'A group expense splitting project with bills, participants, expenses, and individual shares. More screenshots and implementation details will be added when ready.',
    preview: 'split',
  },
  {
    title: 'Snezhy Karaoke',
    kind: 'Web application · In progress',
    short: 'A shared karaoke queue for the host and guests.',
    detail: 'A self hosted karaoke web app in progress. The host manages playback and the queue while guests use their phones as a songbook to search and add songs.',
    preview: 'karaoke',
  },
  {
    title: 'Home Lab',
    kind: 'Networking · Self hosting',
    short: 'Learning systems by running services myself.',
    detail: 'A hands on space for Linux, containers, networking, and self hosted services. I have worked with Docker, Immich, Jellyfin, Minecraft hosting, and Cloudflare tunnels.',
    preview: 'lab',
  },
]

export const tools = [
  { name: 'Tailscale' },
  { name: 'Cloudflare' },
  { name: 'NetBird' },
  { name: 'Nginx Proxy Manager' },
  { name: 'Docker' },
  { name: 'Proxmox VE' },
  { name: 'Linux' },
  { name: 'Hermes Agent' },
  { name: 'Codex' },
  { name: 'OpenClaw' },
  { name: 'n8n' },
  { name: 'Supabase' },
]
