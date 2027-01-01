import React from "react"
import { IEvent } from "../../models/Event"
import { Contact } from "../../pages/contact/Contact"
import { Location } from "../../pages/details/details-cmp/sections/Location"
import { Gallery } from "../../pages/gallery/Gallery"
import { Maps } from "../../pages/maps/Maps"
import { getEventDateMs } from "../../utils/event-date"
import { getFilledSections } from "./details-sections"
import { DetailsTabs } from "./DetailsTabs"
import { Heats } from "./Heats"
import { RegistrationNotes } from "./RegistrationNotes"
import { getSchedule } from "./schedule"
import { getPageSections, SectionPath } from "./sections"

const noop = () => {}

const Details: React.FC<{ event: IEvent }> = ({ event }) => {
    const isPast = getEventDateMs(event) < Date.now()
    const schedule = getSchedule(event)

    return (
        <>
            {schedule.length > 0 && <section className="l-section l-schedule">
                <h2 className="l-title">לוח הזמנים באירוע</h2>
                <ol>
                    {schedule.map(({ label, value }, index) => <li key={index}>
                        <strong>{value}</strong>
                        <span>{label}</span>
                    </li>)}
                </ol>
            </section>}
            <section className="l-section l-more"><DetailsTabs event={event} isPast={isPast} /></section>
            {getFilledSections(event, isPast).location && <section className="l-section l-arrival"><Location event={event} /></section>}
        </>
    )
}

const Content: React.FC<{ event: IEvent, path: SectionPath }> = ({ event, path }) => {
    switch (path) {
        case 'enrollment': return <section className="l-section">
            <Heats event={event} hasPrices />
            <RegistrationNotes event={event} />
        </section>
        case 'details': return <Details event={event} />
        case 'maps': return <section className="l-section l-maps"><Maps event={event} pageHeader={noop} /></section>
        case 'gallery': return <section className="l-section"><Gallery event={event} pageHeader={noop} /></section>
        case 'contact': return <section className="l-section"><Contact event={event} pageHeader={noop} /></section>
    }
}

/** Every page but the home page: a banner with the title, and the content under it */
export const InnerPage: React.FC<{ event: IEvent, path: SectionPath }> = ({ event, path }) => (
    <>
        <div className="l-banner">
            <h1>{getPageSections(event).find(section => section.path === path)?.label}</h1>
            <div className="l-banner__photo" />
        </div>
        <Content event={event} path={path} />
    </>
)
