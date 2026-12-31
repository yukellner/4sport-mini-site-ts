import { ISponsor } from "../../../../models/Sponsor"
import React, { useState } from "react";

export const SponsorCard: React.FC<{ sponsor: ISponsor }> = ({ sponsor }) => {
    const [isFramed, setIsFramed] = useState(false)

    // 4sport's standard 160x100 logos come with a frame and a shadow drawn into the image
    const checkFrame = ({ currentTarget }: React.SyntheticEvent<HTMLImageElement>) =>
        setIsFramed(currentTarget.naturalWidth === 160 && currentTarget.naturalHeight === 100)

    return (
        <a className="sponsor-card" href={sponsor.link || undefined} target="_blank" rel="noopener noreferrer">
            <div className="sponsor-card__logo">
                <img className={isFramed ? 'is-framed' : undefined} src={sponsor.logoUrl} alt="" loading="lazy" onLoad={checkFrame} />
            </div>
            <span className="sponsor-card__name">
                {sponsor.description}
            </span>
        </a>
    )
}
