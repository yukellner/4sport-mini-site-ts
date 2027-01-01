import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons"
import { TextNotes } from "../../components/TextNotes"
import { IEvent } from "../../models/Event"
import { getHeatRegistrationUrl, getRegistration } from "../shared/registration"

/** One row per heat with its start time, prices and registration, instead of separate cards and tables */
export const ModernRegistration: React.FC<{ event: IEvent }> = ({ event }) => {
    const { periods, isPast, isOpen, heats, pricedOnly } = getRegistration(event)

    return (
        <>
            <ul className="m-heats">
                {[...heats, ...pricedOnly].map((heat, index) => {
                    const isVisible = index < heats.length
                    return <li className={`m-heat ${isVisible ? '' : 'm-heat--minor'}`} key={index}>
                        <div className="m-heat__name">
                            <h3>{heat.description}</h3>
                            {isVisible && <p>
                                {[heat.amami ? 'עממי' : 'תחרותי', heat.startHeat && `זינוק ${heat.startHeat}`, heat.minAge > 0 && `מגיל ${heat.minAge}`].filter(Boolean).join(' · ')}
                            </p>}
                        </div>
                        {heat.prices && periods.length > 0 && <dl className="m-heat__prices">
                            {periods.map(({ label, until, priceIndex }) => <div key={priceIndex}>
                                <dt>{label}{until && <span>עד {until.split(' ')[0]}</span>}</dt>
                                <dd>{heat.prices[priceIndex]}₪</dd>
                            </div>)}
                        </dl>}
                        {isOpen && isVisible && <a className="btn btn-primary" href={getHeatRegistrationUrl(event, heat)}
                            aria-label={`הרשמה: ${heat.description}`}>לחץ להרשמה</a>}
                    </li>
                })}
            </ul>
            <div className="m-registration-foot">
                {!isOpen && <p className="status-note">ההרשמה הסתיימה</p>}
                {isPast && event.resultsUrl && <a className="btn btn-primary" href={event.resultsUrl}>לחץ לתוצאות</a>}
                {!!event.showParticipants && <a className="btn btn-outline" href={event.participantsListUrl}>לחץ לרשימת המשתתפים</a>}
                {!event.isRegistrationInEventDay && !isPast && <p className="callout">
                    <FontAwesomeIcon icon={faCircleInfo} />
                    לא תתאפשר הרשמה במקום ביום האירוע
                </p>}
            </div>
            {event.enrollmentInclude?.trim() && <div className="m-notes"><TextNotes text={event.enrollmentInclude} /></div>}
        </>
    )
}
