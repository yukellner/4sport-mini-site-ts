import { getVisibleHeats } from "../../../utils/visible-heats"
import { IEvent } from "../../../models/Event"
import {HeatBox} from "./components/HeatBox"

export const Heats:React.FC<{event: IEvent}> = ({event}) => {
    const heats = getVisibleHeats(event)
    if (heats.length === 0) return null

    return (
        <section className="section main-heats">
            <div className="container">
                <h2 className="section-title">המקצים</h2>
                <div className="heats-container">
                    {heats.map(heat =>
                        <HeatBox key={heat.description} heat={heat} event={event}/>
                    )}
                </div>
            </div>
        </section>
    )
}
