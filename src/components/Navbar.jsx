import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Collection', '/collection'],
  ['Contact', '/contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const closeOnDesktopResize = () => {
      if (window.innerWidth > 760) setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnDesktopResize)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnDesktopResize)
    }
  }, [open])

  return (
    <header className={`navbar ${scrolled || location.pathname !== '/' ? 'navbar--solid' : ''} ${open ? 'navbar--menu-open' : ''}`}>
      <Link className="brand" to="/" aria-label="AEVON home">AEVON</Link>
      <nav className="nav-desktop" aria-label="Primary navigation">
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
        ))}
      </nav>
      <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="mobile-navigation" className={`nav-mobile ${open ? 'nav-mobile--open' : ''}`} aria-label="Mobile navigation" aria-hidden={!open}>
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
