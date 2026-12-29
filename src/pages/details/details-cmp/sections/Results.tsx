import { IEvent } from "../../../../models/Event"
import { getPastResults, getResultsUrl } from "../../../../utils/past-results"

export const Results: React.FC<{ event: IEvent, isPast: boolean }> = ({ event, isPast }) => {
    const pastResults = getPastResults(event)

    return (
        <div className="resaluts-container">
            <h2 className="panel-title">תוצאות</h2>
            {isPast && <a className="btn btn-primary" href={event.resultsUrl}>לחץ לתוצאות</a>}
            {pastResults.length > 0 && <>
                <h3 className="panel-subtitle">תוצאות משנים קודמות</h3>
                <ul className="past-results">
                    {pastResults.map(({ year, eventId }) =>
                        <li key={eventId}>
                            <a className="btn btn-outline" href={getResultsUrl(eventId)} target="_blank" rel="noreferrer"
                                aria-label={`תוצאות ${year}, נפתח באתר 4sport`}>{year}</a>
                        </li>
                    )}
                </ul>
            </>}
        </div >
    )
}
