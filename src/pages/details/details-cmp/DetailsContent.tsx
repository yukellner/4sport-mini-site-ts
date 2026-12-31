import { IEvent } from "../../../models/Event"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarDays, faFileMedical, faFile, faAward, faVenusMars, faLocationDot, faStopwatch} from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from "react"
import { getHeatsCategories } from "../../../utils/heat-categories"
import { getFilledHtml, getParagraphs } from "../../../utils/html-text"
import { toHref } from "../../../utils/link"
import { getPastResults } from "../../../utils/past-results"
import { DetailsModal } from "./DetailsModal"

export const DetailsContent: React.FC<{
    event: IEvent,
    target: number,
    activeSection: string,
    setActiveSection: (section: string) => void
}> = ({ event, target, activeSection, setActiveSection }) => {
    const [totalPrizes, setTotalPrizes] = useState<number>(0)

    useEffect(() => {
        checkPrizes()
    }, [])

    const checkPrizes = () => {
        let totalPrizes: number = 0;
        event.heats.map(heat => heat.prizes.map(prize => totalPrizes = totalPrizes + prize.nis))
        setTotalPrizes(totalPrizes)
    }

    const isPast = target < Date.now()

    const sections = [
        { name: 'calendar', title: 'לוז', icon: faCalendarDays, isShown: true },
        { name: 'prize', title: 'פרסים', icon: faAward, isShown: totalPrizes > 0 || !!getFilledHtml(event.prizesText) },
        { name: 'category', title: 'קטגוריות', icon: faVenusMars, isShown: getHeatsCategories(event).length > 0 },
        { name: 'results', title: 'תוצאות', icon: faStopwatch, isShown: isPast || getPastResults(event).length > 0 },
        { name: 'location', title: 'הגעה', icon: faLocationDot, isShown: !!toHref(event.wazeDirection) || !!getFilledHtml(event.trafficText) },
        { name: 'terms', title: 'תקנון', icon: faFile, isShown: !!event.termLinks?.length || getParagraphs(event.terms).length > 0 },
        { name: 'medical', title: 'הצהרת בריאות', icon: faFileMedical, isShown: !!event.medicalLinks?.length },
    ]

    return (
        <div id="DetailsContent" className="DetailsContent">
            <div className="details-icons">
                {sections.filter(section => section.isShown).map(section =>
                    <button
                        type="button"
                        key={section.name}
                        className={`details-tab${activeSection === section.name ? ' is-active' : ''}`}
                        aria-pressed={activeSection === section.name}
                        onClick={() => setActiveSection(section.name)}>
                        <FontAwesomeIcon className="icon" icon={section.icon} />
                        <span>{section.title}</span>
                    </button>
                )}
            </div>
            <div className="card details-panel" key={activeSection}>
                <DetailsModal event={event} modalText={activeSection} isPast={isPast} />
            </div>
        </div>
    )
}
