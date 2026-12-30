import { IEvent } from "../models/Event"

export interface IPastResult {
    year: number;
    /** Event id on 4sport-live.com */
    eventId: number;
}

/** Newest first. */
export const getPastResults = (event: IEvent): IPastResult[] =>
    [...(event.pastResults ?? [])].sort((a, b) => b.year - a.year)

export const getResultsUrl = (eventId: number): string =>
    `https://www.4sport-live.com/results/home2?event=${eventId}`
