import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faWaze } from "@fortawesome/free-brands-svg-icons"
import { RichText } from "../../components/RichText"
import { StatusBtn } from "../../components/StatusBtn"
import { IEvent } from "../../models/Event"
import { getParagraphs } from "../../utils/html-text"
import { toHref } from "../../utils/link"

export const HeroActions: React.FC<{ event: IEvent }> = ({ event }) => {
    const wazeUrl = toHref(event.wazeDirection)
    return (
        <div className="l-actions">
            <StatusBtn event={event} className="btn-primary btn-lg" />
            {wazeUrl && <a className="btn btn-outline btn-lg" href={wazeUrl} target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faWaze} />
                ניווט עם Waze
            </a>}
        </div>
    )
}

export const About: React.FC<{ event: IEvent }> = ({ event }) => {
    if (!event.homePageText || getParagraphs(event.homePageText).length === 0) return null
    return (
        <section className="l-section l-about">
            <div>
                <h2 className="l-title">על המרוץ</h2>
                <RichText html={event.homePageText} />
            </div>
            {event.detailsImage && <img src={event.detailsImage} alt="" loading="lazy" />}
        </section>
    )
}
