import { RefObject, useEffect, useState } from "react"
import { IImage } from "../../../models/Image"

const isSavingData = () => !!(navigator as any).connection?.saveData

/** The API's thumbnails are only 200px wide, so they show first, and each is replaced
 *  by the full photo once the visitor gets near it. Returns the address to show for a photo */
export const useSharpPhotos = (gridRef: RefObject<HTMLElement>, images: IImage[]) => {
    const [sharp, setSharp] = useState<Record<string, boolean>>({})

    useEffect(() => {
        if (!gridRef.current || isSavingData()) return
        const tiles = Array.from(gridRef.current.children)
        const observer = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return
            observer.unobserve(target)
            const { original } = images[tiles.indexOf(target)]
            // swapped only when it is ready to paint, so the tile never goes blank
            const photo = new Image()
            photo.src = original
            photo.decode()
                .then(() => setSharp(current => ({ ...current, [original]: true })))
                .catch(() => { /* the thumbnail stays */ })
        }), { rootMargin: '300px' })
        tiles.forEach(tile => observer.observe(tile))
        return () => observer.disconnect()
    }, [gridRef, images])

    return ({ original, thumbnail }: IImage) => sharp[original] ? original : thumbnail
}
