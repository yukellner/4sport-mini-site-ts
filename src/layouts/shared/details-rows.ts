import { IEvent } from "../../models/Event"
import { getFilledSections } from "./details-sections"
import { getFilledHtml } from "../../utils/html-text"

/** The details that open on demand. The schedule and the arrival have sections of their own */
export const getDetailsRows = (event: IEvent, isPast: boolean) => {
    const filled = getFilledSections(event, isPast)
    return [
        { name: 'prize', title: 'פרסים', isShown: filled.prize },
        { name: 'category', title: 'קטגוריות', isShown: filled.category },
        { name: 'results', title: 'תוצאות', isShown: filled.results },
        { name: 'terms', title: 'תקנון', isShown: filled.terms },
        { name: 'medical', title: 'הצהרת בריאות', isShown: filled.medical },
        { name: 'comments', title: 'מידע נוסף', isShown: !!getFilledHtml(event.comments) },
    ].filter(row => row.isShown)
}
