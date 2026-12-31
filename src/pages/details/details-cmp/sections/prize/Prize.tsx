import React from "react";
import { RichText } from "../../../../../components/RichText"
import { getFilledHtml } from "../../../../../utils/html-text"
import {IEvent} from "../../../../../models/Event";
import {PrizeDetails} from "./components/prizeTable/PrizeDetails";

export const Prize: React.FC<{ event: IEvent }> = ({ event }) => {
    const prizesText = getFilledHtml(event.prizesText)

    return (
        <div className="resaluts-container">
            <h2 className="panel-title">פרסים</h2>
            {event.heats.map((heat,index) =>
                !!heat.prizes?.length &&
                <div key={index} className="prize-group">
                    <h3 className="panel-subtitle">{heat.description}</h3>
                    <PrizeDetails prizes={heat.prizes}/>
                </div>
            )}
            {prizesText && <div className="prizes-text">
                <RichText html={prizesText} />
            </div>}
        </div >
    )
}
