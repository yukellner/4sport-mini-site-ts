import React from "react"
import { IEvent } from "../../models/Event"
import { getDistance } from "../../utils/heat-name"
import { getHeatRegistrationUrl, getRegistration } from "./registration"

const DISTANCE_TEXT = /\d+(?:\.\d+)?\s*ק["'״׳”]*מ/

/** The heats as cards led by their distance. The prices are for the registration page only */
export const Heats: React.FC<{ event: IEvent, hasPrices?: boolean }> = ({ event, hasPrices = false }) => {
    const { periods, isOpen, heats } = getRegistration(event)

    return (
        <ul className="l-heats">
            {heats.map((heat, index) => {
                const distance = getDistance(heat.description)
                const name = distance ? heat.description.replace(DISTANCE_TEXT, '').trim() : heat.description
                const type = heat.amami ? 'עממי' : 'תחרותי'
                return <li key={index}>
                    <h3>
                        {distance && <span className="l-heats__distance">{distance}<small>ק"מ</small></span>}
                        {name && <> <span>{name}</span></>}
                    </h3>
                    <p>
                        {/* skipped when the name already says it */}
                        {!name.includes(type) && <span>{type}</span>}
                        {heat.startHeat && <span>זינוק {heat.startHeat}</span>}
                        {heat.minAge > 0 && <span>מגיל {heat.minAge}</span>}
                    </p>
                    {hasPrices && heat.prices && periods.length > 0 && <dl>
                        {periods.map(({ label, until, priceIndex }) => <div key={priceIndex}>
                            <dt>{label}{until && <span>עד {until.split(' ')[0]}</span>}</dt>
                            <dd>{heat.prices[priceIndex]}₪</dd>
                        </div>)}
                    </dl>}
                    {isOpen && <a className="btn btn-primary" href={getHeatRegistrationUrl(event, heat)}
                        aria-label={`הרשמה: ${heat.description}`}>לחץ להרשמה</a>}
                </li>
            })}
        </ul>
    )
}
