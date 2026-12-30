import { useEffect, useRef, useState } from "react";
import { IEvent } from "../../../models/Event"

const matches = (query: string) => window.matchMedia(query).matches

// The cover image stays underneath, so it shows while the video loads and whenever the video can't play
export const HeroVideo: React.FC<{ event: IEvent }> = ({ event }) => {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isAllowed] = useState(() =>
        !matches('(prefers-reduced-motion: reduce)') && !(navigator as any).connection?.saveData)
    // picked once, so rotating the phone doesn't download a second video
    const [isMobile] = useState(() => matches('(max-width: 639.98px)'))

    // a phone never gets the wide video: without a mobile one it shows the image
    const src = isMobile ? event.mainVideoMobile : event.mainVideo

    useEffect(() => {
        const video = videoRef.current
        if (!video) return
        // React doesn't write the muted attribute, and iPhones only autoplay a video that has it
        video.defaultMuted = true
        video.muted = true
        video.play().catch(() => { /* autoplay is blocked, e.g. in low power mode: the image stays */ })
    }, [src])

    if (!src || !isAllowed) return null

    return (
        <video
            ref={videoRef}
            className={`hero__video ${isPlaying ? 'is-playing' : ''}`}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
            onPlaying={() => setIsPlaying(true)}
        />
    )
}
