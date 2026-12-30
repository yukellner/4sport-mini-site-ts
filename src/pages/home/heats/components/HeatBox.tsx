import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPersonBiking, faPersonRunning, faPersonSwimming, IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { HandcycleIcon } from "../../../../components/HandcycleIcon"
import { StatusBtn } from "../../../../components/StatusBtn"
import { IHeat } from "../../../../models/Heat"
import { IEvent } from "../../../../models/Event"

const raceIcons: { [eventType: string]: IconDefinition } = {
    run: faPersonRunning,
    swim: faPersonSwimming,
    bike: faPersonBiking,
    tri: faPersonRunning,
}

export const HeatBox: React.FC<{ heat: IHeat, event: IEvent }> = ({ heat, event }) => {
    const raceIcon = raceIcons[event.eventType]
    const isHandcycle = heat.description.includes('אופני יד')

    function goToRegistrationWithRolls() {
        window.location.href = `${event.registrationUrl}&skipRolls=1&skipWithRolls=${heat.Rolls}`
    }

    return (
        <article className="heat-card">
            {(isHandcycle || raceIcon) && <span className="heat-card__icon">
                {isHandcycle ? <HandcycleIcon className="heat-card__handcycle" /> : <FontAwesomeIcon icon={raceIcon} />}
            </span>}
            <h3 className="heat-card__title">{heat.description}</h3>
            <div className="heat-card__tags">
                <span className="tag">{heat.amami ? 'עממי' : 'תחרותי'}</span>
                {heat.startHeat && <span className="tag tag--muted">זינוק {heat.startHeat}</span>}
            </div>
            <StatusBtn event={event} goToRegistration={goToRegistrationWithRolls} />
        </article>
    )
}
