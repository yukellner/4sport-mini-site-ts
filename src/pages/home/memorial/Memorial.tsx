import { IEvent } from "../../../models/Event"
import { getParagraphs } from "../../../utils/html-text"

const MAX_NAME_LENGTH = 60

// The person the race commemorates, shown only when there is both a text and an image. The first line of the text is the name, as long as it is short enough to be one
export const Memorial: React.FC<{ event: IEvent }> = ({ event }) => {
    const paragraphs = getParagraphs(event.memorialText)
    if (!paragraphs.length || !event.memorialImage) return null

    const name = paragraphs[0].length <= MAX_NAME_LENGTH ? paragraphs[0] : null
    const story = name ? paragraphs.slice(1) : paragraphs

    return (
        <section className="section section--tight memorial">
            <div className="container container--narrow">
                <article className="memorial__card">
                    <img className="memorial__image" src={event.memorialImage} alt={name || ''} loading="lazy" />
                    <div className="memorial__content">
                        <h2>
                            <span className="memorial__label">המרוץ נערך לזכר</span>
                            {name}
                        </h2>
                        {story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                    </div>
                </article>
            </div>
        </section>
    )
}
