import { IEvent } from "../models/Event"

export interface IPastResult {
    year: number;
    /** Event id on 4sport-live.com */
    eventId: number;
}

// Fallback by event codeName, used only while the API doesn't return `pastResults` for the event.
const PAST_RESULTS: Record<string, IPastResult[]> = {
    kfarsaba: [
        { year: 2026, eventId: 4075 },
        { year: 2025, eventId: 3849 },
        { year: 2023, eventId: 3630 },
        { year: 2022, eventId: 3435 },
        { year: 2019, eventId: 1209 },
        { year: 2018, eventId: 2310 },
        { year: 2017, eventId: 2213 },
        { year: 2016, eventId: 2100 },
        { year: 2015, eventId: 2006 },
        { year: 2014, eventId: 1928 },
        { year: 2013, eventId: 1870 },
        { year: 2012, eventId: 1809 },
        { year: 2011, eventId: 1747 },
        { year: 2009, eventId: 1654 },
        { year: 2008, eventId: 1602 },
        { year: 2007, eventId: 1553 },
    ],
}

/** Newest first. A list from the API wins, even an empty one. */
export const getPastResults = (event: IEvent): IPastResult[] =>
    [...(event.pastResults ?? PAST_RESULTS[event.codeName] ?? [])].sort((a, b) => b.year - a.year)

export const getResultsUrl = (eventId: number): string =>
    `https://www.4sport-live.com/results/home2?event=${eventId}`
