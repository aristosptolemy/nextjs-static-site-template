'use client'
import styles from './Header.module.css'

import { staticPages } from '@config/site';
import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'


export default function HeaderNav() {
  //console.log(staticPages)
  const pages = staticPages.sort((a, b) => a.orderNum - b.orderNum)
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  const closeMenu = () => {
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div
      className={styles.navContainer}
      ref={navRef}
    >
      <button
        type="button"
        className={styles.menuButton}
        onClick={() => setOpen(prev => !prev)}
        aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
        aria-expanded={open}
        aria-controls="header-navigation"
      >
        <div className={styles.hamburger}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      <nav
        id="header-navigation"
        className={`${styles.nav} ${open ? styles.open : ''}`}
        aria-label="メインナビゲーション"
      >
        {pages.map((row, index) => (
          <Link
            key={index}
            href={row.pagePath}
            className={styles.link}
          >
            {row.pageName}
          </Link>
        ))}
      </nav>

    </div>
  )
}




