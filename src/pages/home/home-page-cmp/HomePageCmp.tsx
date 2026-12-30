import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faWaze } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { isExpired, StatusBtn } from "../../../components/StatusBtn";
import CountdownTimer from "../../../components/countdown/CountdownTimer";
import { IEvent } from "../../../models/Event"
import { toHref } from "../../../utils/link";
import { HeroVideo } from "./HeroVideo";
import { formatEventDate, getEventDateMs } from "../../../utils/event-date";

export const HomePageCmp: React.FC<{ event: IEvent }> = ({ event }) => {
    const wazeUrl = toHref(event.wazeDirection)

    return (
        <section className="hero">
            <div className="hero__bg"></div>
            <HeroVideo event={event} />
            <div className="container hero__content">
                {event.status === 'registration' && !isExpired(event) && <span className="hero__badge">ההרשמה בעיצומה!</span>}
                <h1 className="hero__title">{event.description}</h1>
                <ul className="hero__meta">
                    <li>
                        <FontAwesomeIcon icon={faCalendarDays} />
                        {formatEventDate(event)}
                    </li>
                    {event.location && <li>
                        <FontAwesomeIcon icon={faLocationDot} />
                        {event.location}
                    </li>}
                </ul>
                <CountdownTimer targetDate={getEventDateMs(event)} />
                <div className="hero__actions">
                    <StatusBtn event={event} className="btn-primary btn-lg" />
                    <Link className="btn btn-glass btn-lg" to={`/${event.codeName}/details`}>פרטים מלאים</Link>
                    {wazeUrl && <a className="btn btn-glass btn-lg" href={wazeUrl} target="_blank" rel="noreferrer">
                        <FontAwesomeIcon icon={faWaze} />
                        ניווט עם Waze
                    </a>}
                </div>
            </div>
        </section>
    )
}
