import { IHeat } from "../models/Heat"
import { getDistance } from "./heat-name"

/**
 * The heats to show on the maps page. When they are all the same distance and share one map, they become a single
 * route named after the distance. Heats with different maps stay apart, so no route is lost.
 */
export const getMapRoutes = (heats: IHeat[]): IHeat[] => {
    const shown = heats.filter(heat => heat.showMap === 1)
    const withMap = shown.find(heat => heat.mapUrl)
    if (shown.length < 2 || !withMap) return shown

    const distance = getDistance(withMap.description)
    const isSameRoute = distance && shown.every(heat =>
        getDistance(heat.description) === distance && (!heat.mapUrl || heat.mapUrl === withMap.mapUrl))

    return isSameRoute ? [{ ...withMap, description: `${distance} ק"מ`, routeDescription: '' }] : shown
}
