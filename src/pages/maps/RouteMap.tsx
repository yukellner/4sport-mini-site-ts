import React, { useEffect, useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faMapLocationDot } from "@fortawesome/free-solid-svg-icons"

// the loader leaves even if the map never reports that it loaded
const MAX_WAIT_MS = 20000
// the frame reports that it loaded before the map in it is drawn, and there is no way to ask when it is
const DRAWING_MS = 4000

const Route = () => (
    <svg className="route-map__route" viewBox="0 0 240 90" aria-hidden="true">
        <path d="M12 72 C 40 10, 78 14, 96 46 S 150 88, 172 48 S 206 12, 228 22" pathLength="100" />
        <path className="route-map__progress" d="M12 72 C 40 10, 78 14, 96 46 S 150 88, 172 48 S 206 12, 228 22" pathLength="100" />
        <circle cx="12" cy="72" r="5" />
        <circle cx="228" cy="22" r="5" />
    </svg>
)

/** An interactive map is a whole application that slows the page down, so it loads only when asked for */
export const RouteMap: React.FC<{ url: string, name: string }> = ({ url, name }) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'ready'>('idle')
    const [isFrameLoaded, setIsFrameLoaded] = useState(false)

    useEffect(() => {
        if (status !== 'loading') return
        const timer = setTimeout(() => setStatus('ready'), isFrameLoaded ? DRAWING_MS : MAX_WAIT_MS)
        return () => clearTimeout(timer)
    }, [status, isFrameLoaded])

    return (
        <div className={`map-frame route-map is-${status}`}>
            {status !== 'idle' && <iframe
                src={url}
                title={`מפת המסלול: ${name}`}
                scrolling="no"
                onLoad={() => setIsFrameLoaded(true)}
            />}
            <div className="route-map__cover" aria-hidden={status === 'ready'}>
                <Route />
                {status === 'idle'
                    ? <button type="button" className="btn btn-primary btn-lg" aria-label={`הצגת המפה: ${name}`} onClick={() => setStatus('loading')}>
                        <FontAwesomeIcon icon={faMapLocationDot} />
                        הצגת המפה
                    </button>
                    : <p role="status">המפה בדרך אליך...</p>}
            </div>
        </div>
    )
}
