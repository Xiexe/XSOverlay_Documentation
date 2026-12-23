import React from 'react'
import { useRouter } from 'next/router'
import { DocsThemeConfig, useConfig } from 'nextra-theme-docs'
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

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://xsoverlay.vercel.app').replace(/\/$/, '')
const EMBED_IMAGE_URL = `${SITE_URL}/main_capsule.png`
const DEFAULT_DESCRIPTION = 'Documentation for XSOverlay.'

const config: DocsThemeConfig = {
  useNextSeoProps() {
    const { asPath } = useRouter()
    const { frontMatter } = useConfig()
    const pathname = asPath.split(/[?#]/)[0] || '/'
    const pageUrl = `${SITE_URL}${pathname}`
    const description = frontMatter.description || DEFAULT_DESCRIPTION

    return {
      titleTemplate: pathname === '/' ? 'XSOverlay Documentation' : '%s – XSOverlay',
      description,
      openGraph: {
        type: 'website',
        siteName: 'XSOverlay Documentation',
        url: pageUrl,
        description,
        images: [
          {
            url: EMBED_IMAGE_URL,
            secureUrl: EMBED_IMAGE_URL,
            width: 1232,
            height: 706,
            alt: 'XSOverlay',
            type: 'image/png',
          },
        ],
        ...frontMatter.openGraph,
      },
      twitter: {
        cardType: 'summary_large_image',
      },
    }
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
  head: function useHead() {
    const { asPath } = useRouter()
    const { title, frontMatter } = useConfig()
    const pathname = asPath.split(/[?#]/)[0] || '/'
    const ogTitle =
      frontMatter.title ||
      (pathname === '/' || !title ? 'XSOverlay Documentation' : `${title} – XSOverlay`)
    const description = frontMatter.description || DEFAULT_DESCRIPTION

    return (
      <>
        <link
          rel="shortcut icon"
          type="image/x-icon"
          href="/appicon.png"
        />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={EMBED_IMAGE_URL} />
        <meta name="twitter:image:alt" content="XSOverlay" />
      </>
    )
  },
    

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
