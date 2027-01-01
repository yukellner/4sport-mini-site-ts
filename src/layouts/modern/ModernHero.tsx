import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCalendarDays, faLocationDot } from "@fortawesome/free-solid-svg-icons"
import { faWaze } from "@fortawesome/free-brands-svg-icons"
import CountdownTimer from "../../components/countdown/CountdownTimer"
import { isExpired, StatusBtn } from "../../components/StatusBtn"
import { IEvent } from "../../models/Event"
import { HeroVideo } from "../../pages/home/home-page-cmp/HeroVideo"
import { formatEventDate, getEventDateMs } from "../../utils/event-date"
import { toHref } from "../../utils/link"
import { splitTitle } from "../shared/event-title"

/** The opening screen as a board of tiles */
export const ModernHero: React.FC<{ event: IEvent }> = ({ event }) => {
    const wazeUrl = toHref(event.wazeDirection)
    const { name, year } = splitTitle(event.description)

    return (
        <section className="m-hero">
            <div className="m-tile m-hero__title">
                {event.status === 'registration' && !isExpired(event) && <span className="m-hero__badge">ההרשמה בעיצומה!</span>}
                <h1>{name}{year && <> <span>{year}</span></>}</h1>
                <StatusBtn event={event} className="m-btn-light btn-lg" />
            </div>
            <div className="m-tile m-hero__media"><HeroVideo event={event} /></div>
            <div className="m-tile m-hero__fact">
                <FontAwesomeIcon icon={faCalendarDays} />
                <strong>{formatEventDate(event)}</strong>
            </div>
            {event.location && <div className="m-tile m-hero__fact">
                <FontAwesomeIcon icon={faLocationDot} />
                <strong>{event.location}</strong>
                {wazeUrl && <a href={wazeUrl} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faWaze} /> ניווט עם Waze</a>}
            </div>}
            {!isExpired(event) && <div className="m-tile m-hero__clock"><CountdownTimer targetDate={getEventDateMs(event)} /></div>}
        </section>
    )
}
