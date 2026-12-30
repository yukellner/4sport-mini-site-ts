import { RichText } from "../../../components/RichText"
import { IEvent } from "../../../models/Event"
import { getParagraphs } from "../../../utils/html-text"

// The event's introduction, shown only when there is one. Its first paragraph is styled as a lead
export const About: React.FC<{ event: IEvent }> = ({ event }) => {
    if (!event.homePageText || !getParagraphs(event.homePageText).length) return null

    return (
        <section className="section about">
            <div className="container">
                <h2 className="section-title">על המרוץ</h2>
                <RichText html={event.homePageText} />
            </div>
        </section>
    )
}
