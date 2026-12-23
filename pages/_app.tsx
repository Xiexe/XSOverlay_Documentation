import type { AppProps } from 'next/app'
import { SectionLinkCopy } from '../components/section-link-copy'
import { useTargetCardHighlight } from '../components/use-target-card-highlight'
import '../styles/reference.css'
import '../styles/section-links.css'

export default function App({ Component, pageProps }: AppProps) {
  useTargetCardHighlight()
  return (
    <>
      <Component {...pageProps} />
      <SectionLinkCopy />
    </>
  )
}
