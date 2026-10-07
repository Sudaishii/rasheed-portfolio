import { defineConfig } from 'vite'
import { renderPortfolio } from './src/render'

export default defineConfig({
  plugins: [{
    name: 'portfolio-static-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<div id="app"></div>', () => `<div id="app">${renderPortfolio()}</div>`)
      },
    },
  }],
})
