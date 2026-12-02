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

  return (
    <header className={`navbar ${scrolled || location.pathname !== '/' ? 'navbar--solid' : ''}`}>
      <Link className="brand" to="/" aria-label="AEVON home">AEVON</Link>
      <nav className="nav-desktop" aria-label="Primary navigation">
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
        ))}
      </nav>
      <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <div className={`nav-mobile ${open ? 'nav-mobile--open' : ''}`}>
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>
        ))}
      </div>
    </header>
  )
}
