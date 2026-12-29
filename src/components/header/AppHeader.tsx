import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { IEvent } from "../../models/Event";
import { StatusBtn } from "../StatusBtn";

const navLinks = [
    { path: 'home', label: 'בית' },
    { path: 'enrollment', label: 'הרשמה' },
    { path: 'details', label: 'פרטים מלאים' },
    { path: 'maps', label: 'מפות ומסלולים' },
    { path: 'gallery', label: 'גלריה' },
    { path: 'contact', label: 'צור קשר' },
]

export const AppHeader: React.FC<{ event: IEvent, existPage: string }> = ({ event, existPage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const { pathname } = useLocation()
    const basePath = `/${event.codeName}`
    const isHomeRoot = pathname === basePath || pathname === `${basePath}/`

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        setIsMenuOpen(false)
    }, [pathname])

    useEffect(() => {
        if (!isMenuOpen) return

        const onKeyDown = (ev: KeyboardEvent) => {
            if (ev.key === 'Escape') setIsMenuOpen(false)
        }
        document.body.classList.add('menu-open')
        window.addEventListener('keydown', onKeyDown)
        return () => {
            document.body.classList.remove('menu-open')
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [isMenuOpen])

    const isHome = isHomeRoot || pathname === `${basePath}/home`
    const headerClassName = ['site-header', isHome && 'is-home', isScrolled && 'is-scrolled', isMenuOpen && 'is-menu-open'].filter(Boolean).join(' ')

    return (
        <header id="main-header" className={headerClassName}>
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                <filter id="logo-remove-white" colorInterpolationFilters="sRGB">
                    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 -4 -4 12 0" result="notWhite" />
                    <feComposite in="SourceGraphic" in2="notWhite" operator="in" />
                </filter>
            </svg>
            <div className="container site-header__inner">
                <NavLink className="site-brand" to={`${basePath}/`}>
                    <img className="site-brand__logo" src={event.logo} alt={'event logo'} />
                    {event.shortName && <span className="site-brand__name">{event.shortName}</span>}
                </NavLink>
                <span className="site-header__page">{existPage}</span>

                <nav id="navbar" className="site-nav">
                    <ul>
                        {navLinks.filter(link => link.path !== 'maps' || event.showMaps).map(link =>
                            <li key={link.path}>
                                <NavLink
                                    className={({ isActive }) => (isActive || (link.path === 'home' && isHomeRoot) ? "active-class" : "not-active-class")}
                                    onClick={() => setIsMenuOpen(false)}
                                    to={`${basePath}/${link.path}`}>
                                    {link.label}
                                </NavLink>
                            </li>
                        )}
                    </ul>
                </nav>

                <div className="site-header__cta">
                    <StatusBtn event={event} />
                </div>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-label="תפריט"
                    aria-controls="navbar"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(isOpen => !isOpen)}>
                    <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
                </button>
            </div>
        </header>
    )
}
