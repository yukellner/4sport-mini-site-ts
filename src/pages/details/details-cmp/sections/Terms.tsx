import { RichText } from "../../../../components/RichText"
import { IEvent } from "../../../../models/Event"

export const Terms: React.FC<{ event: IEvent }> = ({ event }) => {
    return (
        <div className="terms-container">
            <h2 className="panel-title">תקנון</h2>
            {event.terms && <RichText html={event.terms} />}
            {!!event.termLinks?.length && <div className="panel-actions">
                {event.termLinks.map(link =>
                    <a className="btn btn-outline" href={link.link} key={link.link} target="_blank" rel="noreferrer">{link.name}</a>
                )}
            </div>}
        </div>
    )
}
