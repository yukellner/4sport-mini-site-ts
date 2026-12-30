import { IEvent } from "../../models/Event"
import { toHref } from "../../utils/link"
import React from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faTiktok, faYoutube } from "@fortawesome/free-brands-svg-icons";

const year = new Date().getFullYear()

/** The event's social pages. Networks without an address are left out */
const getSocialLinks = (event: IEvent) => [
    { name: 'פייסבוק', icon: faFacebookF, url: event.facebook },
    { name: 'אינסטגרם', icon: faInstagram, url: event.instagram },
    { name: 'טיקטוק', icon: faTiktok, url: event.tiktok },
    { name: 'יוטיוב', icon: faYoutube, url: event.youtube },
].flatMap(({ url, ...link }) => {
    const href = toHref(url)
    return href ? [{ ...link, url: href }] : []
})

export const AppFooter: React.FC<{event: IEvent}> = ({event}) => {
    const { codeName } = useParams()
    const socialLinks = getSocialLinks(event)

    return (
        <footer id="footer-container" className="site-footer">
            <div className="container">
                <div className="site-footer__row">
                    <div className="site-footer__brand">
                        <img src={event.logo} alt="" />
                        <span>{event.shortName || event.description}</span>
                    </div>
                    {socialLinks.length > 0 && <ul className="site-footer__social">
                        {socialLinks.map(({ name, icon, url }) =>
                            <li key={name}>
                                <a href={url} target="_blank" rel="noreferrer" aria-label={`${name}, נפתח בחלון חדש`}>
                                    <FontAwesomeIcon icon={icon} />
                                </a>
                            </li>
                        )}
                    </ul>}
                </div>
                <div className="site-footer__row site-footer__row--bottom">
                    <a className="site-footer__link" href="http://www.4sport.co.il">
                        © {year} כל הזכויות שמורות ל4ספורט בע״מ
                    </a>
                    <nav className="site-footer__legal" aria-label="מידע משפטי">
                        <Link className="site-footer__link" to={`/${codeName}/terms`}>תנאי שימוש</Link>
                        <Link className="site-footer__link" to={`/${codeName}/privacy`}>מדיניות פרטיות</Link>
                    </nav>
                </div>
            </div>
        </footer>

    )
}
