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

/** Told like a cover story: a large photo with the headline cut into it, the facts in one line, and the race as an article */
export const MagazineHome: React.FC<{ event: IEvent }> = ({ event }) => {
    const { moments } = useHomePhotos(event.eventId)
    const { name, year } = splitTitle(event.description)

    return (
        <>
            <section className="z-cover">
                <div className="z-cover__media"><HeroVideo event={event} /></div>
                <div className="z-headline">
                    {event.status === 'registration' && !isExpired(event) && <p>ההרשמה בעיצומה!</p>}
                    <h1>{name}{year && <> <span>{year}</span></>}</h1>
                </div>
                <div className="z-facts">
                    <p>
                        <strong>{formatEventDate(event)}</strong>
                        {event.location && <span>{event.location}</span>}
                    </p>
                    {!isExpired(event) && <div className="l-clock"><CountdownTimer targetDate={getEventDateMs(event)} /></div>}
                    <HeroActions event={event} />
                </div>
            </section>
            {event.tavTeken === 1 && <EgudCmp event={event} />}
            <About event={event} />
            {getVisibleHeats(event).length > 0 && <section className="l-section">
                <h2 className="l-title">המקצים</h2>
                <Heats event={event} />
            </section>}
            <Moments event={event} photos={moments} />
            <Memorial event={event} />
        </>
    )
}
