import React from "react"
import CountdownTimer from "../../components/countdown/CountdownTimer"
import { isExpired } from "../../components/StatusBtn"
import { IEvent } from "../../models/Event"
import { EgudCmp } from "../../pages/home/egud-cmp/EgudCmp"
import { HeroVideo } from "../../pages/home/home-page-cmp/HeroVideo"
import { Memorial } from "../../pages/home/memorial/Memorial"
import { Moments } from "../../pages/home/moments/Moments"
import { formatEventDate, getEventDateMs } from "../../utils/event-date"
import { getVisibleHeats } from "../../utils/visible-heats"
import { splitTitle } from "../shared/event-title"
import { Heats } from "../shared/Heats"
import { About, HeroActions } from "../shared/HomeParts"
import { useHomePhotos } from "../shared/useHomePhotos"

/** Led by the people: photos of the participants from the first screen, and the story before the heats */
export const CommunityHome: React.FC<{ event: IEvent }> = ({ event }) => {
    const { moments } = useHomePhotos(event.eventId)
    const { name, year } = splitTitle(event.description)
    // two open the page beside the video, and the rest come later, so no photo repeats
    const openingPhotos = moments.slice(0, 2)

    return (
        <>
            <section className="c-hero">
                <div className="c-hero__text">
                    {event.status === 'registration' && !isExpired(event) && <p className="c-hero__status">ההרשמה בעיצומה!</p>}
                    <h1>{name}{year && <> <span>{year}</span></>}</h1>
                    <p className="c-hero__facts">
                        <strong>{formatEventDate(event)}</strong>
                        {event.location && <span>{event.location}</span>}
                    </p>
                    <HeroActions event={event} />
                    {!isExpired(event) && <div className="c-clock l-clock"><CountdownTimer targetDate={getEventDateMs(event)} /></div>}
                </div>
                <div className="c-hero__photos">
                    <div className="c-hero__media"><HeroVideo event={event} /></div>
                    {openingPhotos.map(({ original }) => <img key={original} src={original} alt="" />)}
                </div>
            </section>
            {event.tavTeken === 1 && <EgudCmp event={event} />}
            <About event={event} />
            {getVisibleHeats(event).length > 0 && <section className="l-section c-heats">
                <h2 className="l-title">המקצים</h2>
                <Heats event={event} />
            </section>}
            <Moments event={event} photos={moments.slice(2)} />
            <Memorial event={event} />
        </>
    )
}
