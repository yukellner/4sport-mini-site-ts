import { IEvent } from "../../models/Event"
import { getHeatsCategories } from "../../utils/heat-categories"
import { getFilledHtml, getParagraphs } from "../../utils/html-text"
import { toHref } from "../../utils/link"
import { getPastResults } from "../../utils/past-results"

/** Which of the details sections have something to show for this event */
export const getFilledSections = (event: IEvent, isPast: boolean) => ({
    prize: event.heats.some(heat => heat.prizes?.some(prize => prize.nis > 0)) || !!getFilledHtml(event.prizesText),
    category: getHeatsCategories(event).length > 0,
    results: isPast || getPastResults(event).length > 0,
    location: !!toHref(event.wazeDirection) || !!getFilledHtml(event.trafficText),
    terms: !!event.termLinks?.length || getParagraphs(event.terms).length > 0,
    medical: !!event.medicalLinks?.length,
})
