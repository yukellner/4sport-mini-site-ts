import { IEvent } from "../../models/Event"
import React from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";

const year = new Date().getFullYear()

// Fill in the page addresses here. An icon without an address is shown but isn't a link
const socialLinks = [
    { name: 'פייסבוק', icon: faFacebookF, url: '' },
    { name: 'אינסטגרם', icon: faInstagram, url: '' },
    { name: 'טיקטוק', icon: faTiktok, url: '' },
]

export const AppFooter: React.FC<{event: IEvent}> = ({event}) => {
    const { codeName } = useParams()

    return (
        <footer id="footer-container" className="site-footer">
            <div className="container">
                <div className="site-footer__row">
                    <div className="site-footer__brand">
                        <img src={event.logo} alt="" />
                        <span>{event.shortName || event.description}</span>
                    </div>
                    <ul className="site-footer__social">
                        {socialLinks.map(({ name, icon, url }) =>
                            <li key={name}>
                                {url ?
                                    <a href={url} target="_blank" rel="noreferrer" aria-label={`${name}, נפתח בחלון חדש`}>
                                        <FontAwesomeIcon icon={icon} />
                                    </a> :
                                    <span><FontAwesomeIcon icon={icon} /></span>}
                            </li>
                        )}
                    </ul>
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
