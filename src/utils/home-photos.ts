import { IGallery } from "../models/Gallery"
import { IImage } from "../models/Image"

export interface IHomePhotos {
    about?: IImage
    moments: IImage[]
}

const MOMENTS_COUNT = 5
// a small gallery is shown only on its own page
const MIN_PHOTOS = MOMENTS_COUNT + 1
const MAX_CHECKED = 24

// The gallery has no sizes, so they are read from the thumbnails, which are small
const isLandscape = (image: IImage) => new Promise<boolean>(resolve => {
    const thumbnail = new Image()
    thumbnail.onload = () => resolve(thumbnail.naturalWidth > thumbnail.naturalHeight)
    thumbnail.onerror = () => resolve(false)
    thumbnail.src = image.thumbnail
})

// Neighbouring photos are often of the same moment, so the picks are spread over the whole list
const pickSpread = <T,>(items: T[], count: number): T[] =>
    Array.from({ length: count }, (_, i) => items[Math.round(i * (items.length - 1) / (count - 1))])

/** Photos from the event's gallery for the home page: the newest one beside the text, and a varied few for the grid. */
export const getHomePhotos = async (eventId: number): Promise<IHomePhotos> => {
    const response = await fetch(`https://www.4sport-live.com/miniSite/gallery?eventId=${eventId}`)
    const { gallery = [] }: Partial<IGallery> = await response.json()
    if (gallery.length < MIN_PHOTOS) return { moments: [] }

    const newest = gallery.slice(-MAX_CHECKED).reverse()
    const fits = await Promise.all(newest.map(isLandscape))
    const [about, ...rest] = newest.filter((_, i) => fits[i])

    return { about, moments: rest.length >= MOMENTS_COUNT ? pickSpread(rest, MOMENTS_COUNT) : [] }
}
