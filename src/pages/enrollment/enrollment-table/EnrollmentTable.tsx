import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { IEvent } from "../../../models/Event"
import { isExpired } from "../../../components/StatusBtn"
import React from "react"
import { TextNotes } from "../../../components/TextNotes"
import { getPricePeriods } from "../../../utils/price-periods"
import { getHeatsByStartTime } from "../../../utils/visible-heats"

export const EnrollmentTable: React.FC<{ event: IEvent }> = ({ event }) => {
    const pricePeriods = getPricePeriods(event)
    const isPast = isExpired(event)
    const startingHeats = getHeatsByStartTime(event)

    return (
        <div className="container container--narrow section--tight enrollment-table">
            {pricePeriods.length > 0 && <div className="card">
                <h2 className="card-title">טבלת מחירים</h2>
                <div className="table-wrap">
                    <table className={`data-table top-table ${pricePeriods.length > 2 ? 'is-dense' : ''}`}>
                        <thead>
                        <tr>
                            <th>מקצה</th>
                            {pricePeriods.map(period => <th key={period.priceIndex}>
                                <div className="th-label">{period.label}</div>
                                <div className="th-date">
                                    עד {period.until.split(' ')[0]}{' '}
                                    <span className="th-time">{period.until.split(' ')[1]}</span>
                                </div>
                            </th>)}
                        </tr>
                        </thead>
                        {event.heats.map((heat, index) =>
                            <tbody key={index}>
                            {heat.prices && <tr >
                                <td>{heat.description}</td>
                                {pricePeriods.map(({ priceIndex }) => <td key={priceIndex}>{heat.prices[priceIndex]}₪</td>)}
                            </tr>}
                            </tbody>
                        )}
                    </table>
                </div>
            </div>}

            {startingHeats.length > 0 && <div className="card">
                <h2 className="card-title">זמני זינוק</h2>
                <div className="table-wrap">
                    <table className="data-table bottom-table">
                        <thead>
                        <tr>
                            <th>מקצה</th>
                            <th>סוג</th>
                            <th>זמן זינוק</th>
                            <th>מגיל</th>
                        </tr>
                        </thead>
                        <tbody>
                        {startingHeats.map((heat, index) =>
                            <tr key={index}>
                                <td>{heat.description}</td>
                                <td>{heat.amami ? `עממי` : `תחרותי`}</td>
                                <td>{heat.startHeat}</td>
                                <td>{heat.minAge}</td>
                            </tr>)}
                        </tbody>
                    </table>
                </div>
            </div>}

            <div className="enrollment-actions">
                {(event.status === 'registration' && !isPast) ?
                    <a className="btn btn-primary btn-lg" href={event.registrationUrl}>לחץ להרשמה</a>
                    :
                    <h2 className="status-note">ההרשמה הסתיימה</h2>}
                {isPast && event.resultsUrl && <a className="btn btn-primary btn-lg" href={event.resultsUrl}>לחץ לתוצאות</a>}
                {event.showParticipants != 0 &&
                    <a className="btn btn-outline btn-lg" href={event.participantsListUrl}>לחץ לרשימת המשתתפים</a>}
            </div>

            {!event.isRegistrationInEventDay && !isPast &&
                <p className="callout">
                    <FontAwesomeIcon icon={faCircleInfo} />
                    לא תתאפשר הרשמה במקום ביום האירוע
                </p>
            }
            {event.enrollmentInclude?.trim() && <div className="card">
                <TextNotes text={event.enrollmentInclude} />
            </div>}
        </div>
    )
}


