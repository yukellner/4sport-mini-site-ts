import React, { useEffect, useRef, useState } from "react"

/** Renders its content only when the visitor gets near it, so a long page doesn't load its maps up front */
export const LazyMount: React.FC<{ minHeight: string, children: React.ReactNode }> = ({ minHeight, children }) => {
    const ref = useRef<HTMLDivElement>(null)
    const [isNear, setIsNear] = useState(false)

    useEffect(() => {
        if (isNear || !ref.current) return
        const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsNear(true), { rootMargin: '600px 0px' })
        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [isNear])

    return <div ref={ref} style={isNear ? undefined : { minHeight }}>{isNear && children}</div>
}
