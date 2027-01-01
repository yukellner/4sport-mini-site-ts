import React from "react"
import { IEvent } from "../../models/Event"
import { PagesLayout } from "../shared/PagesLayout"
import { SportyHome } from "./SportyHome"
import "./sporty.scss"

const SportyLayout: React.FC<{ event: IEvent }> = ({ event }) =>
    <PagesLayout event={event} className="sporty" home={<SportyHome event={event} />} />

export default SportyLayout
