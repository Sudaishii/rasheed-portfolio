import { labStations, renderLabDirectory } from './homelab-content.js'

// Coordinates belong to the room artwork. Equipment, cats and labels share this viewBox.
const locations = {
  network: { x: 172, y: 194, width: 200, height: 319, pin: [274, 575] },
  compute: { x: 473, y: 84, width: 587, height: 431, pin: [768, 550] },
  storage: { x: 1163, y: 270, width: 197, height: 246, pin: [1264, 565] },
  workstation: { x: 545, y: 624, width: 445, height: 288, pin: [1118, 824] },
}

function station(id) {
  const { x, y, width, height, pin } = locations[id]
  const info = labStations[id]
  const labelWidth = Math.max(174, info.label.length * 13 + 72)
  return `<g class="lab-zone" data-lab-zone="${id}" role="button" tabindex="0" aria-label="Explore ${info.name.replace('&','&amp;')}" aria-pressed="false">
    <title>${info.name.replace('&','&amp;')}</title>
    <rect class="lab-zone-target" x="${x}" y="${y}" width="${width}" height="${height}"/>
    <path class="lab-zone-corners" d="M${x} ${y+28}v-28h28M${x+width-28} ${y}h28v28M${x+width} ${y+height-28}v28h-28M${x+28} ${y+height}h-28v-28"/>
    <g class="lab-zone-marker" transform="translate(${pin.join(' ')})">
      <path class="lab-map-pin" d="${id==='workstation'?'M-135 16h-24l-12-12':'M0-5v-18'}"/>
      <rect class="lab-marker-shadow" x="${-labelWidth/2+3}" y="3" width="${labelWidth}" height="40"/>
      <rect class="lab-marker-surface" x="${-labelWidth/2}" y="0" width="${labelWidth}" height="40"/>
      <text class="lab-marker-number" x="${-labelWidth/2+12}" y="26">${info.index}</text>
      <text class="lab-marker-name" x="${-labelWidth/2+43}" y="26">${info.label.toUpperCase()}</text>
    </g>
  </g>`
}

// Frame windows are registered to the head/feet rather than the sheet's cell edges.
// This keeps the body in place while hands work, and keeps walking frames from jumping.
const poses = {
  walk: { width: 180, height: 144, crop: [360,288], frames: [[32,26],[426,26],[788,26],[1168,26]] },
  inspect: { width: 168, height: 146, crop: [360,312], frames: [[17,340],[407,340],[762,340],[1151,340]] },
  typing: { width: 170, height: 156, crop: [340,312], frames: [[26.5,684],[408,684],[785.5,684],[1164,684]] },
}

function worker(id, x, y, task, delay = 0) {
  const pose = poses[task]
  const shadowWidth = task === 'walk' ? 60 : task === 'typing' ? 44 : 34
  return `<g id="${id}" class="pixel-worker pixel-worker--${task}" transform="translate(${x} ${y})" style="--worker-delay:${delay}s" aria-hidden="true">
    <g class="worker-travel">
      <path class="sprite-shadow" d="M-${shadowWidth}-8h${shadowWidth*2}v4h8v8h-8v4h-${shadowWidth*2}v-4h-8v-8h8Z"/>
      <g class="worker-facing">
        ${pose.frames.map(([left,top],index)=>`<svg class="worker-frame worker-frame--${index}" x="${-pose.width/2}" y="${-pose.height}" width="${pose.width}" height="${pose.height}" viewBox="${left} ${top} ${pose.crop.join(' ')}" overflow="hidden" preserveAspectRatio="none"><use href="#lab-cat-art"/></svg>`).join('')}
      </g>
    </g>
  </g>`
}

export function renderHomelabScene() {
  return `<figure class="homelab-diorama homelab-diorama--laboratory" data-lab-panel="room" aria-label="Interactive pixel-art homelab laboratory">
    <div class="lab-scene-toolbar">
      <span class="lab-view-label"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 2h14v6H3zM3 12h14v6H3zM6 5h.1M6 15h.1M10 5h4m-4 10h4M5 8v4m10-4v4"/></svg> THE LAB <span>/ RASHEED’S WORKSPACE</span></span>
      <div class="lab-view-switch" role="group" aria-label="Home Lab view"><button type="button" data-lab-show="room" aria-pressed="true">Room</button><button type="button" data-lab-show="stack" aria-pressed="false">Stack</button></div>
      <div class="lab-camera-controls" role="group" aria-label="Room zoom">
        <button type="button" data-lab-zoom="out" aria-label="Zoom out">−</button>
        <button type="button" data-lab-zoom="reset" aria-label="Reset room view"><span data-lab-zoom-value>100%</span></button>
        <button type="button" data-lab-zoom="in" aria-label="Zoom in">+</button>
      </div>
    </div>
    <div class="lab-scene-content"><div class="lab-viewport" id="lab-room">
      <svg class="homelab-infrastructure-map" viewBox="0 0 1536 1024" role="group" aria-labelledby="homelab-art-title homelab-art-description">
        <title id="homelab-art-title">Inside Rasheed’s homelab, a bird’s-eye laboratory</title>
        <desc id="homelab-art-description">A 2D pixel-art server laboratory with network equipment, compute racks, storage and one personal workstation. A tuxedo cat represents Rasheed at his desk, calico cats check equipment, and an orange tabby walks through the aisle. Select equipment to explore Proxmox VE, Docker, Linux, Tailscale, Immich, Jellyfin, Minecraft and the tools I use.</desc>
        <defs><image id="lab-cat-art" href="/homelab/cats.webp" width="1536" height="1024"/></defs>
        <image class="lab-interior-art" href="/homelab/pixel-room.webp" width="1536" height="1024" aria-hidden="true"/>
        <g class="lab-equipment-activity" aria-hidden="true"><path class="equipment-led equipment-led--activity" d="M714 174h5v4h-5zM914 243h5v4h-5zM1223 347h4v4h-4z"/><path class="equipment-led equipment-led--activity" style="animation-delay:-1.8s" d="M521 244h4v4h-4zM1210 347h4v4h-4zM262 465h4v4h-4z"/></g>
        <g class="lab-workers" aria-hidden="true">
          ${worker('pixel-worker-network',350,557,'inspect',-2)}
          ${worker('pixel-worker-inspecting',995,556,'inspect')}
          ${worker('pixel-worker-walking',450,624,'walk')}
          ${worker('pixel-worker-operator',766,876,'typing')}
        </g>
        ${Object.keys(labStations).map(station).join('')}
      </svg>
      <span class="lab-scene-hint">Select equipment to explore the stack</span>
    </div>${renderLabDirectory()}</div>
    <figcaption class="lab-inspector" aria-live="polite" aria-atomic="true">
      <span class="lab-inspector__index" data-lab-index>~/lab</span>
      <div class="lab-inspector__copy"><strong data-lab-name>4 areas · 1 home lab</strong><p data-lab-description>A place to build, host and experiment.</p></div>
      <button class="lab-inspector__close" type="button" data-lab-clear aria-label="Clear selected equipment" hidden>×</button>
    </figcaption>
  </figure>`
}
