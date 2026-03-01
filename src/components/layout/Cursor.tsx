'use client'
import { useEffect } from 'react'

export default function Cursor() {
  useEffect(() => {
    const dot  = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    if (!dot || !ring) return

    let rx = 0, ry = 0
    const move = (e: MouseEvent) => {
      dot.style.left  = e.clientX + 'px'
      dot.style.top   = e.clientY + 'px'
      rx += (e.clientX - rx) * 0.12
      ry += (e.clientY - ry) * 0.12
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
    }

    const onEnter = () => {
      dot.style.width  = '48px'
      dot.style.height = '48px'
      ring.style.opacity = '0'
    }
    const onLeave = () => {
      dot.style.width  = '8px'
      dot.style.height = '8px'
      ring.style.opacity = '1'
    }

    let raf: number
    const loop = (e: MouseEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => move(e))
    }

    window.addEventListener('mousemove', loop)
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', loop)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />
    </>
  )
}
