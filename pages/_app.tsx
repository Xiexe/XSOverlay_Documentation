import type { AppProps } from 'next/app'
import { useTargetCardHighlight } from '../components/use-target-card-highlight'
import '../styles/reference.css'

export default function App({ Component, pageProps }: AppProps) {
  useTargetCardHighlight()
  return <Component {...pageProps} />
}
