import { IEvent } from "../models/Event"

const LAYOUTS = ['classic', 'modern', 'community', 'sporty', 'magazine'] as const
export type EventLayout = typeof LAYOUTS[number]

const PREVIEW_KEY = 'layout-preview'
const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname)

// an address that was typed or opened, unlike a refresh or the back button
const isNewVisit = () => {
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    return navigation?.type === 'navigate'
}

/** On a local run only, ?layout=modern stands in for the API's field. Not every link carries it on,
 *  so a refresh still remembers it, and opening an address without it gives the event's own layout */
const getPreview = (): string | null => {
    if (!isLocal) return null
    const asked = new URLSearchParams(window.location.search).get('layout')
    if (asked) sessionStorage.setItem(PREVIEW_KEY, asked)
    else if (isNewVisit()) sessionStorage.removeItem(PREVIEW_KEY)
    return sessionStorage.getItem(PREVIEW_KEY)
}

/** The site structure the event asks for. Anything unknown gets the classic one */
export const getEventLayout = (event: IEvent): EventLayout => {
    const wanted = getPreview() || event.layout
    return LAYOUTS.find(layout => layout === wanted) || 'classic'
}
