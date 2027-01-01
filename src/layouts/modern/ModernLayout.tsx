import React from "react"
import { MobileCtaBar } from "../../components/mobile-cta-bar/MobileCtaBar"
import { AppFooter } from "../../components/footer/AppFooter"
import { IEvent } from "../../models/Event"
import { getEventDateMs } from "../../utils/event-date"
import { LayoutRoutes } from "../shared/LayoutRoutes"
import { ModernHeader } from "./ModernHeader"
import { ModernPage } from "./ModernPage"
import "./modern.scss"

const ModernLayout: React.FC<{ event: IEvent }> = ({ event }) => (
    <div className="App modern">
        <ModernHeader event={event} />
        <main className="app-main">
            <LayoutRoutes event={event} home={<ModernPage event={event} />} getPage={() => <ModernPage event={event} />} />
        </main>
        <AppFooter event={event} />
        <MobileCtaBar event={event} targetDate={getEventDateMs(event)} />
    </div>
)

export default ModernLayout
