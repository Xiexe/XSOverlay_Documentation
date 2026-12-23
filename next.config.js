const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
  staticImage: true,
  mdxOptions: {
    rehypePlugins: [require('./mdx-plugins/rehype-reference-cards')],
  },
})

const redirects = [
  ['/Developer/API/websockets/websockets', '/Developer/websocket-api/overview'],
  ['/Developer/API/websockets/apicommands', '/Developer/websocket-api/commands/overlays'],
  ['/Developer/API/websockets/commands/events', '/Developer/websocket-api/events'],
  ['/Developer/API/websockets/commands/:page', '/Developer/websocket-api/commands/:page'],
  ['/Developer/API/legacy_udp/notifications', '/Developer/legacy-udp-notifications'],
  ['/Developer/udp-notifications', '/Developer/legacy-udp-notifications'],
  ['/Developer/themes', '/Developer/themes/overview'],
  ['/gettingstarted', '/getting-started/wrist-overlay'],
  ['/getting-started', '/getting-started/wrist-overlay'],
  ['/settings', '/settings/general'],
  ['/settings/bindings', '/getting-started/controls'],
  ['/debugging', '/commonissues#log-files'],
  ['/overlaysettings', '/getting-started/overlays'],
  ['/overlays', '/getting-started/overlays'],
]

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://xsoverlay.vercel.app')
).replace(/\/$/, '')

module.exports = withNextra({
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  async redirects() {
    return redirects.map(([source, destination]) => ({ source, destination, permanent: true }))
  },
})
