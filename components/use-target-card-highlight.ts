import { useEffect } from 'react'
import { useRouter } from 'next/router'

const HIGHLIGHT_CLASS = 'reference-card--targeted'

// Flashes the reference card that contains the element named by the URL hash,
// so a shared link like /settings/overlays#curved-overlays shows where to look.
// Runs on load and on client-side navigation, where CSS :target doesn't update.
function highlightTargetCard() {
  const id = decodeURIComponent(window.location.hash.slice(1))
  if (!id) return
  const card = document.getElementById(id)?.closest('.reference-card')
  if (!card) return

  card.classList.remove(HIGHLIGHT_CLASS)
  void (card as HTMLElement).offsetWidth // restart the animation when the same link is followed again
  card.classList.add(HIGHLIGHT_CLASS)
  card.addEventListener('animationend', () => card.classList.remove(HIGHLIGHT_CLASS), { once: true })
}

export function useTargetCardHighlight() {
  const router = useRouter()

  useEffect(() => {
    highlightTargetCard()
    router.events.on('hashChangeComplete', highlightTargetCard)
    router.events.on('routeChangeComplete', highlightTargetCard)
    window.addEventListener('hashchange', highlightTargetCard)
    return () => {
      router.events.off('hashChangeComplete', highlightTargetCard)
      router.events.off('routeChangeComplete', highlightTargetCard)
      window.removeEventListener('hashchange', highlightTargetCard)
    }
  }, [router.events])
}
