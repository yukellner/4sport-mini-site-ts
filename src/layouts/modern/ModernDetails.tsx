import React from "react"
import { IEvent } from "../../models/Event"
import { getSchedule } from "../shared/schedule"
import { getDetailsRows } from "../shared/details-rows"
import { DetailsRowContent } from "../shared/DetailsRowContent"

/** The schedule as a timeline, and the other details as rows that open in place */
export const ModernDetails: React.FC<{ event: IEvent, isPast: boolean }> = ({ event, isPast }) => {
    const schedule = getSchedule(event)
    const rows = getDetailsRows(event, isPast)

    return (
        <>
            {schedule.length > 0 && <>
                <h2 className="m-title">לוח הזמנים באירוע</h2>
                <ol className="m-timeline">
                    {schedule.map(({ label, value }, index) => <li key={index}>
                        <strong>{value}</strong>
                        <span>{label}</span>
                    </li>)}
                </ol>
            </>}
            <div className="m-accordion">
                <h2 className="m-title">פרטים מלאים</h2>
                <div>
                    {rows.map(({ name, title }) => <details key={name}>
                        <summary>{title}</summary>
                        <div className="m-accordion__body"><DetailsRowContent event={event} name={name} isPast={isPast} /></div>
                    </details>)}
                </div>
            </div>
        </>
    )
}
