import React, { useEffect } from "react"
import { RichText } from "../../components/RichText"
import { HeaderTitle } from "../../components/HeaderTitle"
import { IEvent } from "../../models/Event"
import { getParagraphs } from "../../utils/html-text"
import { getMapRoutes } from "../../utils/map-routes"
export const Maps: React.FC<{ event: IEvent, pageHeader: Function }> = ({ event, pageHeader }) => {
    useEffect(() => {
        pageHeader("מפות ומסלולים")
    }, [])
    const heats = getMapRoutes(event.heats)
    const trafficText = event.trafficText && getParagraphs(event.trafficText).length > 0 ? event.trafficText : null
    const hasMaps = heats.some(heat => heat.mapUrl)

    return (
        <div className="main-maps min-height">
            <HeaderTitle titleText={'מפות ומסלולים'} />
            <div className="container section--tight maps-list">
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
                            <div className="map-frame"><iframe
                                className="alltrails"
                                src={heat.mapUrl}
                                width="100%"
                                frameBorder="0"
                                scrolling="no"
                                title="AllTrails: Trail Guides and Maps for Hiking, Camping, and Running">
                            </iframe></div> : <div><img width={"100%"} src={heat.mapUrl} alt={`מפת המסלול: ${heat.description}`} loading="lazy" />
                            </div>
                        }
                    </div>
                )}
                {trafficText && <section className="card traffic">
                    <h2>הסדרי תנועה</h2>
                    <RichText html={trafficText} />
                </section>}
            </div>
        </div>
    )
}
