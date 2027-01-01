import React from "react"
import { IEvent } from "../../models/Event"
import { PagesLayout } from "../shared/PagesLayout"
import { CommunityHome } from "./CommunityHome"
import "./community.scss"

const CommunityLayout: React.FC<{ event: IEvent }> = ({ event }) =>
    <PagesLayout event={event} className="community" home={<CommunityHome event={event} />} />

export default CommunityLayout
