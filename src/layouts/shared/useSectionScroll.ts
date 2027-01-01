import { RefObject, useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

const SETTLE_MS = 3000

/** Scrolls to the section named in the address */
export const useSectionScroll = (pageRef: RefObject<HTMLDivElement>) => {
    const { pathname, key } = useLocation()
    const isFirst = useRef(true)

    useEffect(() => {
        const page = pageRef.current
        const section = document.getElementById(pathname.split('/')[2] || '')
        const wasFirst = isFirst.current
        isFirst.current = false
        if (!page) return
        if (!section) {
            window.scrollTo({ top: 0, behavior: wasFirst ? 'auto' : 'smooth' })
            return
        }

        const scroll = () => section.scrollIntoView({ behavior: wasFirst ? 'auto' : 'smooth' })
        scroll()

        // content that loads above the section on the way pushes it down, so it is followed until the visitor scrolls
        const observer = new ResizeObserver(scroll)
        const stop = () => observer.disconnect()
        const userEvents = ['wheel', 'touchstart', 'keydown', 'mousedown']
        observer.observe(page)
        userEvents.forEach(name => window.addEventListener(name, stop, { passive: true }))
        const timer = window.setTimeout(stop, SETTLE_MS)
        return () => {
            stop()
            window.clearTimeout(timer)
            userEvents.forEach(name => window.removeEventListener(name, stop))
        }
    }, [pathname, key, pageRef])
}
