import { IEvent } from "../models/Event"

/** The event the server wrote into the page, or null when it has to be requested from the API */
export const getPageEvent = (): IEvent | null => {
    try {
        const event = JSON.parse(document.getElementById('event-data')?.textContent || 'null')
        return event?.codeName ? event : null
    } catch {
        return null
    }
}
