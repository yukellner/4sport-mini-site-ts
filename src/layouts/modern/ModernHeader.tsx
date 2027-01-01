import React, { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { StatusBtn } from "../../components/StatusBtn"
import { IEvent } from "../../models/Event"
import { getPageSections } from "../shared/sections"

export const ModernHeader: React.FC<{ event: IEvent }> = ({ event }) => {
    const { pathname, search } = useLocation()
    const [current, setCurrent] = useState<string>()
    const navRef = useRef<HTMLElement>(null)
    const basePath = `/${event.codeName}`

    // marks the section that crosses the middle of the screen
    useEffect(() => {
        const visible = new Set<string>()
        const observer = new IntersectionObserver(entries => {
            entries.forEach(({ target, isIntersecting }) => isIntersecting ? visible.add(target.id) : visible.delete(target.id))
            setCurrent(Array.from(visible).pop())
        }, { rootMargin: '-45% 0px -54% 0px' })
        getPageSections(event).forEach(({ path }) => {
            const section = document.getElementById(path)
            if (section) observer.observe(section)
        })
        return () => observer.disconnect()
    }, [event, pathname])

    // on a phone the menu is wider than the screen, so it follows the marked link
    useEffect(() => {
        const nav = navRef.current
        const link = nav?.querySelector<HTMLElement>('.is-current')
        if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return
        const offset = link.getBoundingClientRect().left + link.offsetWidth / 2 - nav.getBoundingClientRect().left - nav.clientWidth / 2
        // not smooth: a second smooth scroll would stop the one that takes the page to its section
        nav.scrollLeft += offset
    }, [current])

    return (
        <header className="m-header">
            <div className="m-header__bar">
                <Link className="m-header__brand" to={{ pathname: basePath, search }}>
                    <img src={event.logo} alt="" />
                    <span>{event.shortName || event.description}</span>
                </Link>
                <nav className="m-header__nav" ref={navRef} aria-label="תפריט ראשי">
                    {getPageSections(event).map(({ path, label }) =>
                        <Link key={path} className={current === path ? 'is-current' : undefined} to={{ pathname: `${basePath}/${path}`, search }}>{label}</Link>
                    )}
                </nav>
                <div className="m-header__cta"><StatusBtn event={event} /></div>
            </div>
        </header>
    )
}
