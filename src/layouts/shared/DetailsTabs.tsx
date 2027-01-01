import React, { useState } from "react"
import { IEvent } from "../../models/Event"
import { getDetailsRows } from "./details-rows"
import { DetailsRowContent } from "./DetailsRowContent"

export const DetailsTabs: React.FC<{ event: IEvent, isPast: boolean }> = ({ event, isPast }) => {
    const rows = getDetailsRows(event, isPast)
    const [openName, setOpenName] = useState(rows[0]?.name)
    const open = rows.find(({ name }) => name === openName)
    if (!open) return null

    return (
        <div className="l-details">
            <div className="l-tabs">
                {rows.map(({ name, title }) =>
                    <button type="button" key={name} aria-pressed={name === openName} onClick={() => setOpenName(name)}>{title}</button>
                )}
            </div>
            <div className="l-panel" key={open.name}>
                <h2 className="l-title">{open.title}</h2>
                <DetailsRowContent event={event} name={open.name} isPast={isPast} />
            </div>
        </div>
    )
}
