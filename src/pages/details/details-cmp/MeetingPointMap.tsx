import React from "react"

export const MeetingPointMap: React.FC<{ src: string, className: string }> = ({ src, className }) =>
    <iframe className={className} src={src} title="מפת שטח הכינוס" loading="lazy" allowFullScreen />
