import { useEffect, useState } from "react"
import { getHomePhotos, IHomePhotos } from "../../utils/home-photos"

/** Photos from the gallery for the home page, empty until they arrive or when there are too few */
export const useHomePhotos = (eventId: number): IHomePhotos => {
    const [photos, setPhotos] = useState<IHomePhotos>({ moments: [] })

    useEffect(() => {
        let isCurrent = true
        getHomePhotos(eventId)
            .then(homePhotos => isCurrent && setPhotos(homePhotos))
            .catch(() => { /* the page is complete without the photos */ })
        return () => { isCurrent = false }
    }, [eventId])

    return photos
}
