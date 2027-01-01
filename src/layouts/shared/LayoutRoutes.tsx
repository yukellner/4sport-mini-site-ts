import React from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { IEvent } from "../../models/Event"
import { Info } from "../../pages/info/Info"
import { Privacy } from "../../pages/legal/Privacy"
import { Terms } from "../../pages/legal/Terms"
import { getPageSections, SectionPath } from "./sections"

const noop = () => {}

/** The same addresses as the classic layout. A one-page layout gives the same page for all of them */
export const LayoutRoutes: React.FC<{
    event: IEvent,
    home: React.ReactElement,
    getPage: (path: SectionPath) => React.ReactElement
}> = ({ event, home, getPage }) => (
    <Routes>
        <Route path="/" element={home} />
        <Route path="/home" element={home} />
        {getPageSections(event).map(({ path }) => <Route key={path} path={`/${path}`} element={getPage(path)} />)}
        <Route path="/terms" element={<Terms pageHeader={noop} />} />
        <Route path="/privacy" element={<Privacy pageHeader={noop} />} />
        {event.customPage && <Route path={`/${event.customPage.name}`} element={<Info event={event} custom={event.customPage} pageHeader={noop} />} />}
        <Route path="*" element={<Navigate to={`/${event.codeName}`} replace />} />
    </Routes>
)
