import { IHeat } from "../models/Heat"
import { getDistance } from "./heat-name"

const mergeSameMap = (routes: IHeat[]): IHeat[] =>
    routes.flatMap((route, index) => {
        const same = routes.filter(other => route.mapUrl && other.mapUrl?.trim() === route.mapUrl.trim())
        if (same.length < 2) return [route]
        if (routes.indexOf(same[0]) !== index) return []
        return [{
            ...route,
            description: Array.from(new Set(same.map(({ description }) => description.trim()))).join(' · '),
            routeDescription: same.map(getRouteDescription).filter(Boolean).join('\n'),
        }]
    })

/**
 * The heats to show on the maps page. Heats of the same distance that share one map become a single route named after
 * the distance. Any other heats with the same map link share one map, named after all of them. Heats with different
 * maps stay apart, so no route is lost.
 */
export const getMapRoutes = (heats: IHeat[]): IHeat[] => {
    const shown = heats.filter(heat => heat.showMap === 1)

    const routes = shown.flatMap(heat => {
        const distance = getDistance(heat.description)
        const sameDistance = shown.filter(other => distance && getDistance(other.description) === distance)
        const withMap = sameDistance.find(other => other.mapUrl)
        const isShared = sameDistance.length > 1 && withMap && sameDistance.every(other => !other.mapUrl || other.mapUrl === withMap.mapUrl)
        if (!isShared) return [heat]

        // the first heat of the distance stands for all of them
        return heat === sameDistance[0] ? [{ ...withMap, description: `${distance} ק"מ`, routeDescription: '' }] : []
    })

    return mergeSameMap(routes)
}

const toWords = (text: string) => text.replace(/["'״׳”]/g, '').split(/[\s,.:\-–]+/).filter(Boolean)
const GENERIC_WORDS = ['ריצה', 'ריצת', 'מרוץ', 'מירוץ', 'מסלול', 'מקצה']

/** The route's description, unless it only repeats the heat's name */
export const getRouteDescription = ({ description, routeDescription }: IHeat): string | undefined => {
    const known = [...toWords(description), ...GENERIC_WORDS]
    return routeDescription && toWords(routeDescription).some(word => !known.includes(word)) ? routeDescription : undefined
}
