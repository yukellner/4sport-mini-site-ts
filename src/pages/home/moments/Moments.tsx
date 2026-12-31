import { Link } from "react-router-dom"
import { IEvent } from "../../../models/Event"
import { IImage } from "../../../models/Image"

/** A few photos from the gallery, with a way to the rest of them. */
export const Moments: React.FC<{ event: IEvent, photos: IImage[] }> = ({ event, photos }) => {
    if (photos.length === 0) return null

    return (
        <section className="section moments">
            <div className="container">
                <h2 className="section-title">רגעים מהמרוץ</h2>
                <Link className="moments__grid" to={`/${event.codeName}/gallery`} aria-label="לגלריית התמונות">
                    {photos.map(photo =>
                        <span className="moments__photo" key={photo.original}>
                            <img src={photo.original} alt="" loading="lazy" />
                        </span>
                    )}
                </Link>
                <div className="moments__more">
                    <Link className="btn btn-outline" to={`/${event.codeName}/gallery`}>לכל התמונות</Link>
                </div>
            </div>
        </section>
    )
}
