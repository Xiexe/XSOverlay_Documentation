import React, { useEffect, useRef, useState } from 'react'

const TOAST_DURATION_MS = 2200

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall back to execCommand when Clipboard API is unavailable or blocked.
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.focus({ preventScroll: true })
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

export function SectionLinkCopy() {
  const [toast, setToast] = useState<{ visible: boolean; message: string }>({
    visible: false,
    message: '',
  })
  const activeAnchorRef = useRef<HTMLAnchorElement | null>(null)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    const clearActive = () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
      if (activeAnchorRef.current) {
        delete activeAnchorRef.current.dataset.copied
        activeAnchorRef.current = null
      }
    }

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest('a.subheading-anchor')
      if (!(anchor instanceof HTMLAnchorElement)) return

      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('#')) return

      const base = `${window.location.origin}${window.location.pathname}`
      const url = new URL(href, base).href

      void copyToClipboard(url).then((copied) => {
        if (!copied) return
        clearActive()
        anchor.dataset.copied = 'true'
        activeAnchorRef.current = anchor
        setToast({ visible: true, message: 'Section link copied to clipboard' })
        timeoutRef.current = window.setTimeout(() => {
          clearActive()
          setToast((prev) => ({ ...prev, visible: false }))
        }, TOAST_DURATION_MS)
      })
    }

    document.addEventListener('click', handleClick)
    return () => {
      document.removeEventListener('click', handleClick)
      clearActive()
    }
  }, [])

  return (
    <div
      className="section-link-toast"
      data-visible={toast.visible ? 'true' : 'false'}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <svg
        className="section-link-toast-icon"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M6.25 10.25L8.75 12.75L13.75 7.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{toast.message}</span>
    </div>
  )
}
