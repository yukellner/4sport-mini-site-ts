import { IEvent } from "../../../../models/Event"
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { formatEventDate } from "../../../../utils/event-date";

export const Calendar: React.FC<{ event: IEvent }> = ({ event }) => {
    const heats = [...event.heats].sort((a, b) => (a.startHeat || '').localeCompare(b.startHeat || ''))

    const rows = [
        { label: 'הגעה והתכנסות', value: event.gatheringTime },
        ...heats.map(heat => ({ label: `זינוק ${heat.description.trim()}`, value: heat.startHeat })),
        { label: 'טקס סיום וחלוקת פרסים', value: event.ceremonyTime },
    ].filter(row => row.value)

    return (
        <div className="calendar-container">
            <h2 className="panel-title">לוח הזמנים באירוע</h2>
            {event.date && <p className="schedule-date">
                <FontAwesomeIcon icon={faCalendarDays} />
                {formatEventDate(event)}
            </p>}
            <ul className="schedule-list">
                {rows.map((row, index) =>
                    <li key={index}>
                        <span>{row.label}</span>
                        <strong>{row.value}</strong>
                    </li>
                )}
            </ul>
        </div >
    )
}
