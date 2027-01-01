import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons"
import { TextNotes } from "../../components/TextNotes"
import { IEvent } from "../../models/Event"
import { getRegistration } from "./registration"

/** Prices of the heats that have no card, and everything else to know before registering */
export const RegistrationNotes: React.FC<{ event: IEvent }> = ({ event }) => {
    const { periods, isPast, isOpen, pricedOnly } = getRegistration(event)

    return (
        <div className="l-notes">
            {pricedOnly.length > 0 && <table className="l-prices">
                <tbody>
                    {pricedOnly.map((heat, index) => <tr key={index}>
                        <th scope="row">{heat.description}</th>
                        {periods.map(({ label, priceIndex }) => <td key={priceIndex}><span>{label}</span> {heat.prices[priceIndex]}₪</td>)}
                    </tr>)}
                </tbody>
            </table>}
            {!isOpen && <p className="status-note">ההרשמה הסתיימה</p>}
            {isPast && event.resultsUrl && <a className="btn btn-primary" href={event.resultsUrl}>לחץ לתוצאות</a>}
            {!!event.showParticipants && <a className="btn btn-outline" href={event.participantsListUrl}>לחץ לרשימת המשתתפים</a>}
            {!event.isRegistrationInEventDay && !isPast && <p className="callout">
                <FontAwesomeIcon icon={faCircleInfo} />
                לא תתאפשר הרשמה במקום ביום האירוע
            </p>}
            {event.enrollmentInclude?.trim() && <TextNotes text={event.enrollmentInclude} />}
        </div>
    )
}
