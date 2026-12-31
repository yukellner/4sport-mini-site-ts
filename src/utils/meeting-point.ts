export interface IMeetingPoint {
    directionsUrl: string;
    embedUrl: string;
}

/** Google Maps addresses for the point in the event's Waze link, or undefined when the link has no coordinates. */
export const getMeetingPoint = (wazeUrl?: string): IMeetingPoint | undefined => {
    const point = wazeUrl?.replace(/%2C/i, ',').match(/[?&](?:ll|to=ll)[.=](-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/)
    if (!point) return undefined

    const coordinates = `${point[1]},${point[2]}`
    return {
        directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${coordinates}`,
        embedUrl: `https://www.google.com/maps?q=${coordinates}&z=16&hl=iw&output=embed`,
    }
}
