/** The API's distance field is often empty, so the distance is read from the heat's name. */
export const getDistance = (description: string): string | undefined =>
    description.match(/(\d+(?:\.\d+)?)\s*ק["'״׳”]*מ/)?.[1]
