import { isExpired } from "../../components/StatusBtn"
import { IEvent } from "../../models/Event"
import { IHeat } from "../../models/Heat"
import { getPricePeriods } from "../../utils/price-periods"
import { getHeatsByStartTime } from "../../utils/visible-heats"

/** What the registration section of every one-page layout shows */
export const getRegistration = (event: IEvent) => {
    const periods = getPricePeriods(event)
    const isPast = isExpired(event)

    return {
        periods,
        isPast,
        isOpen: event.status === 'registration' && !isPast,
        heats: getHeatsByStartTime(event),
        // like in the classic price table, a heat hidden from the site still shows its price
        pricedOnly: periods.length ? event.heats.filter(heat => heat.visibleOnMinisite === 0 && heat.prices) : [],
    }
}

export const getHeatRegistrationUrl = (event: IEvent, heat: IHeat) =>
    `${event.registrationUrl}&skipRolls=1&skipWithRolls=${heat.Rolls}`
