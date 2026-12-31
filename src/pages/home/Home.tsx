import { useEffect, useState } from "react";
import { IEvent } from "../../models/Event";
import { HomePageCmp } from "./home-page-cmp/HomePageCmp";
import { About } from "./about/About";
import { Heats } from "./heats/Heats";
import { Memorial } from "./memorial/Memorial";
import { Moments } from "./moments/Moments";
import { getHomePhotos, IHomePhotos } from "../../utils/home-photos";
import { EgudCmp } from "./egud-cmp/EgudCmp";

export const Home:React.FC<{event: IEvent, pageHeader: Function}> = ({event, pageHeader}) => {
    const [photos, setPhotos] = useState<IHomePhotos>({ moments: [] })
    const eventId = event?.eventId

    useEffect(() => {
        pageHeader("בית")
    }, [])

    useEffect(() => {
        if (!eventId) return
        let isCurrent = true
        getHomePhotos(eventId)
            .then(homePhotos => isCurrent && setPhotos(homePhotos))
            .catch(() => { /* the page is complete without the photos */ })
        return () => { isCurrent = false }
    }, [eventId])
    
    if (!event) return ( <div className="loader"></div> )
    


    return (
        <div className="min-height">
            <HomePageCmp event={event}/>
            {(event.tavTeken===1) && <EgudCmp event={event}/>}
            <About event={event} photo={photos.about}/>
            <Heats event={event}/>
            <Moments event={event} photos={photos.moments}/>
            <Memorial event={event}/>
        </div >
    )
}

