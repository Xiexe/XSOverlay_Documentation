import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'
import { CommandMeta, SettingMeta } from './components/meta'
import { Example } from './components/example'
import { Screenshot } from './components/screenshot'
import { Beta } from './components/beta'
import { ControllerDiagram } from './components/controller-diagram'
import { ControllerLayoutCards } from './components/controller-layout-cards'
import { ModifierIcon, type ModifierIconName } from './components/modifier-icon'
import { QuickAccessCards } from './components/quick-access-cards'

// Pages for features only on XSOverlay's beta branch.
const betaRoutes = new Set<string>()

// Icons matching XSOverlay's in-app Settings sidebar.
const sidebarRouteIcons: Record<string, ModifierIconName> = {
  '/settings/general': 'settingsGeneral',
  '/settings/keyboard': 'settingsKeyboard',
  '/settings/audio': 'settingsAudio',
  '/settings/overlays': 'settingsOverlays',
  '/settings/wrist': 'settingsWrist',
  '/settings/theme': 'settingsTheme',
  '/settings/notifications': 'settingsNotifications',
  '/settings/experimental': 'settingsExperimental',
  '/settings/night-light': 'settingsNightLight',
}

const config: DocsThemeConfig = {
  useNextSeoProps() {
    return { titleTemplate: '%s – XSOverlay' }
  },
  // #29BCB7
  primaryHue: 178,
  primarySaturation: 64,
  components: {
    SettingMeta,
    CommandMeta,
    Example,
    Screenshot,
    Beta,
    ControllerDiagram,
    ControllerLayoutCards,
    ModifierIcon,
    QuickAccessCards,
  },
  sidebar: {
    titleComponent: ({ title, route }: { title: React.ReactNode, route: string }) => {
      const icon = sidebarRouteIcons[route]
      return (
        <span className={icon ? 'sidebar-nav-item' : undefined}>
          {icon ? <ModifierIcon name={icon} className="sidebar-nav-icon" /> : null}
          <span>{title}</span>
          {betaRoutes.has(route) && <Beta />}
        </span>
      )
    },
  },
  head: (
      <>
          <link
              rel="shortcut icon"
              type="image/x-icon"
              href="/appicon.png"
          />
          <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
          <meta property="og:title" content="XSOverlay Documentation"/>
          <meta property="og:description" content="Documentation for XSOverlay."/>
      </>
  ),
    

    logo: <><img alt={""} src={"/appicon.png"} width={32} height={32}  /> <strong>	&nbsp;	 XSOverlay Documentation</strong></> ,
    project: {
        link: 'https://github.com/Xiexe/XSOverlay_Documentation',
  },
  chat: {
    link: 'https://discord.gg/WZm9H2BJU6',
  },
  docsRepositoryBase: 'https://github.com/Xiexe/XSOverlay_Documentation/tree/main/',
}


export default config
