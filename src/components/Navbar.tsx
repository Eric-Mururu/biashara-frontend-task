import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { navLinks } from '../data/navigation'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    mq.addEventListener('change', onChange)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      mq.removeEventListener('change', onChange)
    }
  }, [])

  return (
    <header className="relative border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10 lg:h-[76px] lg:px-20">
        <a href="#home" className="rounded-btn" aria-label="Biashara Softwares home">
          <img src={logo} alt="Biashara Softwares" className="h-10 w-auto lg:h-12" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={link.current ? 'page' : undefined}
                  className={`rounded-btn text-[17px] font-medium transition-colors hover:text-brand ${
                    link.current ? 'text-brand' : 'text-muted'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden rounded-btn bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand/90 lg:inline-block"
        >
          Get a quote
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex size-10 items-center justify-center rounded-btn border border-line text-navy lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full z-20 border-b border-line bg-white shadow-lg lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-6 py-4 md:px-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={link.current ? 'page' : undefined}
                  className={`block rounded-btn py-3 text-lg font-medium ${
                    link.current ? 'text-brand' : 'text-navy'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-btn bg-brand px-5 py-3 text-center font-semibold text-white"
              >
                Get a quote
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}