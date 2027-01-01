import React from "react"
import { RichText } from "../../components/RichText"
import { IEvent } from "../../models/Event"
import { DynamicComponent } from "../../pages/details/details-cmp/DetailsModal"

export const DetailsRowContent: React.FC<{ event: IEvent, name: string, isPast: boolean }> = ({ event, name, isPast }) =>
    name === 'comments' ? <RichText html={event.comments} /> : <DynamicComponent event={event} modalText={name} isPast={isPast} />
