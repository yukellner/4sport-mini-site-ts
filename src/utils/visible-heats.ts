import { IEvent } from "../models/Event"
import { IHeat } from "../models/Heat"

export const getVisibleHeats = (event: IEvent): IHeat[] =>
    event.heats.filter(heat => heat.visibleOnMinisite !== 0)

// "9:30" and "09:30" are the same time; a heat without a start time goes last
const toMinutes = (time?: string) => {
    const match = /^\s*(\d{1,2}):(\d{2})/.exec(time || '')
    return match ? +match[1] * 60 + +match[2] : 24 * 60
}

export const getHeatsByStartTime = (event: IEvent): IHeat[] =>
    getVisibleHeats(event).sort((a, b) => toMinutes(a.startHeat) - toMinutes(b.startHeat))
