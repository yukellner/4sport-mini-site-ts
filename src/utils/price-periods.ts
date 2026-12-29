import { IEvent } from "../models/Event"

export interface IPricePeriod {
    label: string;
    /** Last moment to register at this price, as the API formats it (dd/MM/yy HH:mm) */
    until: string;
    /** Index of the period in `heat.prices` */
    priceIndex: number;
}

const LABELS = ["הרשמה מוקדמת", "הרשמה רגילה", "הרשמה מאוחרת"]

const toSortable = (date: string): string => {
    const [day, time = ""] = date.trim().split(" ")
    return day.split("/").reverse().join("") + time
}

/** The API may hold a placeholder date far ahead, so never show one past the end of registration. */
const capAtEndDate = (date: string | undefined, endDate: string | undefined): string => {
    if (!date || !endDate) return date || endDate || ""
    return toSortable(date) > toSortable(endDate) ? endDate : date
}

/** Registration periods to show. Consecutive periods with the same prices in every heat become one. */
export const getPricePeriods = (event: IEvent): IPricePeriod[] => {
    const prices = event.heats.filter(heat => heat.prices).map(heat => heat.prices)
    const periods: { first: number; last: number }[] = []

    LABELS.forEach((_, i) => {
        if (!prices.some(p => p[i] > 0)) return
        const previous = periods[periods.length - 1]
        if (previous && prices.every(p => p[i] === p[previous.last])) previous.last = i
        else periods.push({ first: i, last: i })
    })

    return periods.map(({ first, last }) => ({
        label: periods.length === 1 ? "הרשמה" : LABELS[first === 0 && last > 0 ? 1 : first],
        until: capAtEndDate(event.priceDates?.[last], event.endDate),
        priceIndex: first,
    }))
}
