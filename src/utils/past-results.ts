import { IEvent } from "../models/Event"

export interface IPastResult {
    year: number;
    /** The results page on 4sport-live.com */
    link: string;
}

/** Newest first. */
export const getPastResults = (event: IEvent): IPastResult[] =>
    (event.pastResults ?? []).filter(({ link }) => link).sort((a, b) => b.year - a.year)
