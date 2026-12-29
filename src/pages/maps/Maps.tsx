import React, { useEffect } from "react"
import { HeaderTitle } from "../../components/HeaderTitle"
import { IEvent } from "../../models/Event"
export const Maps: React.FC<{ event: IEvent, pageHeader: Function }> = ({ event, pageHeader }) => {
    useEffect(() => {
        pageHeader("מפות ומסלולים")
    }, [])
    const heats = event.heats.filter(heat => heat.showMap === 1)
    const hasMaps = heats.some(heat => heat.mapUrl)

    return (
        <div className="main-maps min-height">
            <HeaderTitle titleText={'מפות ומסלולים'} />
            <div className="container container--narrow section--tight maps-list">
                {!hasMaps && <div className="card map-container">
                    <p className="map-pending">המפות יפורסמו בקרוב</p>
                </div>}
                {hasMaps && heats.map(heat =>
                    <div key={heat.Rolls} className="card map-container">
                        <div className="route-header">
                            <h2>{heat.description}</h2>
                        </div>
                        {heat.routeDescription && <p className="route-description">{heat.routeDescription}</p>}

                        {!heat.mapUrl ?
                            <p className="map-pending">המפה תפורסם בקרוב</p> : heat.mapIframe === 1 ?
                            <iframe
                                className="alltrails"
                                src={heat.mapUrl}
                                width="100%"
                                height="400"
                                frameBorder="0"
                                scrolling="no"
                                title="AllTrails: Trail Guides and Maps for Hiking, Camping, and Running">
                            </iframe> : <div><img width={"100%"} src={heat.mapUrl} alt={`מפת המסלול: ${heat.description}`} loading="lazy" />
                            </div>
                        }
                    </div>
                )}
            </div>
        </div>
    )
}
