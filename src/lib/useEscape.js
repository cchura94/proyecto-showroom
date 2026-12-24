import { useEffect } from 'react'

/** Ejecuta `onEscape` al presionar la tecla Escape mientras `active` sea true. */
export function useEscape(active, onEscape) {
  useEffect(() => {
    if (!active) return undefined
    const handler = (event) => {
      if (event.key === 'Escape') onEscape?.()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [active, onEscape])
}
