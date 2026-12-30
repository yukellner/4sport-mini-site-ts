import { useState } from "react"
import { IEvent } from "../../../../models/Event"
import { getPastResults } from "../../../../utils/past-results"

export const Results: React.FC<{ event: IEvent, isPast: boolean }> = ({ event, isPast }) => {
    const pastResults = getPastResults(event)
    const [selectedLink, setSelectedLink] = useState(pastResults[0]?.link)

    return (
        <div className="resaluts-container">
            <h2 className="panel-title">תוצאות</h2>
            {isPast && <a className="btn btn-primary" href={event.resultsUrl}>לחץ לתוצאות</a>}
            {pastResults.length > 0 && <>
                <h3 className="panel-subtitle">תוצאות משנים קודמות</h3>
                <ul className="past-results">
                    {pastResults.map(({ year, link }) =>
                        <li key={link}>
                            <a className="btn btn-outline" href={link} target="_blank" rel="noreferrer"
                                aria-label={`תוצאות ${year}, נפתח באתר 4sport`}>{year}</a>
                        </li>
                    )}
                </ul>
                {/* phones get a picker in place of the long list of years */}
                <div className="past-results-picker">
                    <select aria-label="בחירת שנה" value={selectedLink} onChange={ev => setSelectedLink(ev.target.value)}>
                        {pastResults.map(({ year, link }) => <option key={link} value={link}>{year}</option>)}
                    </select>
                    <a className="btn btn-primary" href={selectedLink} target="_blank" rel="noreferrer">לתוצאות</a>
                </div>
            </>}
        </div >
    )
}
