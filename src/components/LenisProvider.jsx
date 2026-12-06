import { useEffect } from 'react'
import Lenis from 'lenis'

// mirrors original `Sp`
export default function LenisProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      touchMultiplier: 2,
      wheelMultiplier: 1,
      infinite: false,
      autoRaf: false,
    })
    window.__lenis = lenis
    window.dispatchEvent(new CustomEvent('lenis-ready', { detail: lenis }))

    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    })

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      if (window.__lenis === lenis) window.__lenis = undefined
    }
  }, [])

  return children
}
