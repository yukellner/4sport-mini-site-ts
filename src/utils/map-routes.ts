import { IHeat } from "../models/Heat"
import { getDistance } from "./heat-name"

/**
 * The heats to show on the maps page. Heats of the same distance that share one map become a single route named after
 * the distance. Heats with different maps stay apart, so no route is lost.
 */
export const getMapRoutes = (heats: IHeat[]): IHeat[] => {
    const shown = heats.filter(heat => heat.showMap === 1)

    return shown.flatMap(heat => {
        const distance = getDistance(heat.description)
        const sameDistance = shown.filter(other => distance && getDistance(other.description) === distance)
        const withMap = sameDistance.find(other => other.mapUrl)
        const isShared = sameDistance.length > 1 && withMap && sameDistance.every(other => !other.mapUrl || other.mapUrl === withMap.mapUrl)
        if (!isShared) return [heat]

        // the first heat of the distance stands for all of them
        return heat === sameDistance[0] ? [{ ...withMap, description: `${distance} ק"מ`, routeDescription: '' }] : []
    })
}
