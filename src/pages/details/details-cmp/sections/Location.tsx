import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IEvent } from "../../../../models/Event"
import { faGoogle, faWaze } from '@fortawesome/free-brands-svg-icons'
import { faLocationDot } from "@fortawesome/free-solid-svg-icons"
import { toHref } from "../../../../utils/link"
import { getMeetingPoint } from "../../../../utils/meeting-point"
import React from "react";

export const Location: React.FC<{ event: IEvent }> = ({ event }) => {
    const wazeUrl = toHref(event.wazeDirection)
    const meetingPoint = getMeetingPoint(wazeUrl)

    return (
        <div className="location-container">
            <h2 className="panel-title">הגעה לשטח כינוס</h2>
            {event.location && <p className="location-container__place">
                <FontAwesomeIcon icon={faLocationDot} />
                {event.location}
            </p>}
            <div className="location-container__actions">
                <a className="btn btn-primary" href={wazeUrl} target='_blank' rel="noreferrer">
                    <FontAwesomeIcon icon={faWaze} />
                    ניווט עם Waze
                </a>
                {meetingPoint && <a className="btn btn-primary" href={meetingPoint.directionsUrl} target="_blank" rel="noreferrer">
                    <FontAwesomeIcon icon={faGoogle} />
                    ניווט עם Google Maps
                </a>}
            </div>
            {meetingPoint && <iframe
                className="location-container__map"
                src={meetingPoint.embedUrl}
                title="מפת שטח הכינוס"
                loading="lazy"
                allowFullScreen
            />}
        </div>
    )
}
