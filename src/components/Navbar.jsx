import { useState, useEffect } from 'react'
import { Clock, Menu, X } from 'lucide-react'

const links = [
  { href: '#destinations', label: 'Destinations' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#reservation', label: 'Réserver' },
  { href: '#apropos', label: 'L\'agence' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'py-5 bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 text-gold">
          <Clock className="w-6 h-6" />
          <span className="font-display text-2xl font-semibold tracking-wide text-zinc-100">
            TimeTravel<span className="text-gold"> Agency</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-gold transition-colors">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#reservation"
              className="px-5 py-2 rounded-full bg-gold text-ink font-semibold hover:bg-gold-light transition-colors"
            >
              Réserver
            </a>
          </li>
        </ul>

        <button className="md:hidden text-gold" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden glass mt-3 mx-6 rounded-xl p-4 flex flex-col gap-3 text-zinc-200">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-1 hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
