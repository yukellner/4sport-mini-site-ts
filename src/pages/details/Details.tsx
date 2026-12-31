import React, { useEffect, useState } from "react"
import { HeaderTitle } from "../../components/HeaderTitle"
import { RichText } from "../../components/RichText"
import { IEvent } from "../../models/Event"
import { DetailsContent } from "./details-cmp/DetailsContent"
import { MeetingPointMap } from "./details-cmp/MeetingPointMap"
import { toHref } from "../../utils/link"
import { getMeetingPoint } from "../../utils/meeting-point"
import { DetailsMainHeader } from "./details-cmp/DetailsMainHeader"


export const Details: React.FC<{ event: IEvent, pageHeader: Function, target: number }> = ({ target, event, pageHeader }) => {
    const [activeSection, setActiveSection] = useState('calendar')
    const meetingPoint = activeSection === 'location' ? getMeetingPoint(toHref(event.wazeDirection)) : undefined

    useEffect(() => {
        pageHeader("פרטים מלאים")
    }, [])

    return (
        <div className="details-container min-height">
            <HeaderTitle titleText={'פרטים מלאים'} />
            <div className="container section--tight">
                <div className="content-container">
                    <DetailsContent target={target} event={event} activeSection={activeSection} setActiveSection={setActiveSection} />
                    {meetingPoint ?
                        <div className="main-details-container">
                            <MeetingPointMap className="main-details-container__map" src={meetingPoint.embedUrl} />
                        </div> :
                        <DetailsMainHeader event={event} />}
                </div>
                {event.comments && <div className="card custom-notes">
                    <RichText html={event.comments} />
                </div>}
            </div>
        </div >
    )
}
