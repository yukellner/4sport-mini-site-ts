import React from "react"
import { IEvent } from "../../models/Event"
import { PagesLayout } from "../shared/PagesLayout"
import { MagazineHome } from "./MagazineHome"
import "./magazine.scss"

const MagazineLayout: React.FC<{ event: IEvent }> = ({ event }) =>
    <PagesLayout event={event} className="magazine" home={<MagazineHome event={event} />} />

export default MagazineLayout
