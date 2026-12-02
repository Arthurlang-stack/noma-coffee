'use client'

import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { X } from 'lucide-react'
import { navigation } from '../content'
import { Brand, Emblem } from './brand'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const hero = document.querySelector('.hero')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      rootMargin: '-80px 0px 0px',
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  function closeAtSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    dialog.current?.close()
    requestAnimationFrame(() => {
      const title = document.querySelector<HTMLElement>(href === '#inicio' ? '#hero-title' : `${href} h2`)
      title?.focus({ preventScroll: true })
    })
  }

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="header-inner shell">
        <Brand />
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-controls="menu-noma"
          onClick={() => {
            dialog.current?.showModal()
            setOpen(true)
          }}
        >
          <span className="nav-toggle-mark" aria-hidden="true" />
          Menu
        </button>
      </div>

      <dialog
        ref={dialog}
        id="menu-noma"
        className="nav-dialog"
        aria-labelledby="nav-title"
        data-lenis-prevent
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="nav-sheet paper">
          <div className="nav-sheet-top">
            <p id="nav-title" className="kicker">Navegação</p>
            <button type="button" className="nav-close" onClick={() => dialog.current?.close()}>
              Fechar <X size={18} aria-hidden />
            </button>
          </div>
          <nav aria-label="Navegação principal">
            {navigation.map(({ label, href }) => (
              <a href={href} onClick={(event) => closeAtSection(event, href)} key={href}>{label}</a>
            ))}
          </nav>
          <div className="nav-sheet-bottom">
            <Emblem />
            <a href="#inicio" onClick={(event) => closeAtSection(event, '#inicio')}>Voltar ao início</a>
          </div>
        </div>
      </dialog>
    </header>
  )
}
