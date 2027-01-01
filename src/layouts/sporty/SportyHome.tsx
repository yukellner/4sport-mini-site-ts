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

/** Led by full width photos of the race: the video, then the heats over a photo from the gallery */
export const SportyHome: React.FC<{ event: IEvent }> = ({ event }) => {
    const { about: photo, moments } = useHomePhotos(event.eventId)
    const { name, year } = splitTitle(event.description)

    return (
        <>
            <section className="s-hero">
                <div className="s-hero__media"><HeroVideo event={event} /></div>
                {event.status === 'registration' && !isExpired(event) && <p className="s-hero__status">ההרשמה בעיצומה!</p>}
                <h1>{name}{year && <> <span>{year}</span></>}</h1>
                <p className="s-hero__facts">
                    <strong>{formatEventDate(event)}</strong>
                    {event.location && <span>{event.location}</span>}
                </p>
                <HeroActions event={event} />
            </section>
            {!isExpired(event) && <div className="s-clock l-clock">
                <strong>הזינוק בעוד</strong>
                <CountdownTimer targetDate={getEventDateMs(event)} />
            </div>}
            {event.tavTeken === 1 && <EgudCmp event={event} />}
            {getVisibleHeats(event).length > 0 && <section className="l-section s-heats"
                style={photo && { '--photo': `url("${photo.original}")` } as React.CSSProperties}>
                <h2 className="l-title">המקצים</h2>
                <Heats event={event} />
            </section>}
            <About event={event} />
            <Moments event={event} photos={moments} />
            <Memorial event={event} />
        </>
    )
}
