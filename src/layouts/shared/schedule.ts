import { IEvent } from "../../models/Event"
import { getHeatsByStartTime } from "../../utils/visible-heats"

export const getSchedule = (event: IEvent) => [
    { label: 'הגעה והתכנסות', value: event.gatheringTime },
    ...getHeatsByStartTime(event).map(heat => ({ label: `זינוק ${heat.description.trim()}`, value: heat.startHeat })),
    { label: 'טקס סיום וחלוקת פרסים', value: event.ceremonyTime },
].filter(row => row.value)
