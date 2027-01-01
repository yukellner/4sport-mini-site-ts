import React, { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars } from "@fortawesome/free-solid-svg-icons"
import { Link, NavLink, useLocation } from "react-router-dom"
import { StatusBtn } from "../../components/StatusBtn"
import { IEvent } from "../../models/Event"
import { PageDialog } from "./PageDialog"
import { getPageSections } from "./sections"

/** Header of the layouts with separate pages: a row of links, or a menu button on small screens */
export const SiteHeader: React.FC<{ event: IEvent }> = ({ event }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { search } = useLocation()
    const basePath = `/${event.codeName}`
    const closeMenu = () => setIsMenuOpen(false)
    const links = <>
        <NavLink to={{ pathname: basePath, search }} end onClick={closeMenu}>בית</NavLink>
        {getPageSections(event).map(({ path, label }) =>
            <NavLink key={path} to={{ pathname: `${basePath}/${path}`, search }} onClick={closeMenu}>{label}</NavLink>)}
    </>

    return (
        <header className="l-header">
            <Link className="l-header__logo" to={{ pathname: basePath, search }}>
                <img src={event.logo} alt="" />
                <span>{event.shortName || event.description}</span>
            </Link>
            <nav className="l-header__nav" aria-label="תפריט ראשי">{links}</nav>
            <div className="l-header__cta"><StatusBtn event={event} /></div>
            <button type="button" className="l-header__menu" aria-label="תפריט" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(true)}>
                <FontAwesomeIcon icon={faBars} />
            </button>
            {isMenuOpen && <PageDialog label="תפריט" className="l-menu" onClose={closeMenu}>
                <nav aria-label="תפריט ראשי">{links}</nav>
            </PageDialog>}
        </header>
    )
}
