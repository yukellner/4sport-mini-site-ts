import React, { useRef } from "react"
import { RichText } from "../../components/RichText"
import { Sponsors } from "../../components/sponsers/Sponsors"
import { IEvent } from "../../models/Event"
import { Contact } from "../../pages/contact/Contact"
import { Location } from "../../pages/details/details-cmp/sections/Location"
import { Gallery } from "../../pages/gallery/Gallery"
import { Memorial } from "../../pages/home/memorial/Memorial"
import { EgudCmp } from "../../pages/home/egud-cmp/EgudCmp"
import { Maps } from "../../pages/maps/Maps"
import { getEventDateMs } from "../../utils/event-date"
import { getFilledSections } from "../shared/details-sections"
import { getParagraphs } from "../../utils/html-text"
import { ModernDetails } from "./ModernDetails"
import { ModernHero } from "./ModernHero"
import { ModernRegistration } from "./ModernRegistration"
import { LazyMount } from "../shared/LazyMount"
import { useSectionScroll } from "../shared/useSectionScroll"

const noop = () => {}

export const ModernPage: React.FC<{ event: IEvent }> = ({ event }) => {
    const pageRef = useRef<HTMLDivElement>(null)
    useSectionScroll(pageRef)
    const isPast = getEventDateMs(event) < Date.now()

    return (
        <div ref={pageRef}>
            <ModernHero event={event} />
            {event.tavTeken === 1 && <EgudCmp event={event} />}
            {event.homePageText && getParagraphs(event.homePageText).length > 0 && <section className="m-section m-about">
                <h2 className="m-title">על המרוץ</h2>
                <RichText html={event.homePageText} />
            </section>}
            <section className="m-section" id="enrollment">
                <h2 className="m-title">הרשמה</h2>
                <ModernRegistration event={event} />
            </section>
            <section className="m-section" id="details">
                <ModernDetails event={event} isPast={isPast} />
            </section>
            {!!event.showMaps && <section className="m-section" id="maps">
                <h2 className="m-title">מפות ומסלולים</h2>
                <LazyMount minHeight="40rem"><Maps event={event} pageHeader={noop} /></LazyMount>
            </section>}
            {getFilledSections(event, isPast).location && <section className="m-section m-arrival">
                {/* the maps section already has the traffic arrangements */}
                <Location event={event.showMaps ? { ...event, trafficText: null } : event} />
            </section>}
            <section className="m-section m-gallery" id="gallery">
                <h2 className="m-title">גלריה</h2>
                <Gallery event={event} pageHeader={noop} />
            </section>
            <Memorial event={event} />
            <section className="m-section" id="contact">
                <h2 className="m-title">צור קשר</h2>
                <Contact event={event} pageHeader={noop} />
            </section>
            {event.sponsors?.length > 0 && <Sponsors event={event} />}
        </div>
    )
}
