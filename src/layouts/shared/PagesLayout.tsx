import React from "react"
import { AppFooter } from "../../components/footer/AppFooter"
import { MobileCtaBar } from "../../components/mobile-cta-bar/MobileCtaBar"
import ScrollToTop from "../../components/ScrollToTop"
import { Sponsors } from "../../components/sponsers/Sponsors"
import { IEvent } from "../../models/Event"
import { getEventDateMs } from "../../utils/event-date"
import { InnerPage } from "./InnerPage"
import { LayoutRoutes } from "./LayoutRoutes"
import { SiteHeader } from "./SiteHeader"

/** Frame of the layouts with separate pages. Each has its own home page, and its own styles under its class name */
export const PagesLayout: React.FC<{ event: IEvent, className: string, home: React.ReactElement }> = ({ event, className, home }) => (
    <div className={`App ${className}`}>
        <ScrollToTop />
        <SiteHeader event={event} />
        <main className="app-main">
            <LayoutRoutes event={event} home={home} getPage={path => <InnerPage event={event} path={path} />} />
        </main>
        {event.sponsors?.length > 0 && <Sponsors event={event} />}
        <AppFooter event={event} />
        <MobileCtaBar event={event} targetDate={getEventDateMs(event)} />
    </div>
)
