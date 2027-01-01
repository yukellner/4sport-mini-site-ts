import { IPastResult } from "../utils/past-results"
import { CustomPageModel } from "./custom.page.model";
import { IHeat } from "./Heat";
import { ISponsor } from "./Sponsor";
import { ILink } from "./MSLink";

export interface IEvent {
    eventId: number;
    codeName: string;
    /** The structure of the site: "modern", "community", "sporty" or "magazine", anything else is the classic one */
    layout?: string | null;
    pastResults?: IPastResult[] | null;
    description: string;
    shortName: string;
    date: string;
    dateTime: string;
    location: string;
    contactPhone:string;
    backgroundColor: string;
    foregroundColor: string;
    comments:string;
    coverImage: string;
    /** Rich text (html) */
    homePageText?: string | null;
    memorialText?: string | null;
    memorialImage?: string | null;
    trafficText?: string | null;
    prizesText?: string | null;
    mainVideo?: string | null;
    mainVideoMobile?: string | null;
    facebook?: string | null;
    instagram?: string | null;
    tiktok?: string | null;
    youtube?: string | null;
    gatheringTime: string;
    detailsImage: string;
    enrollmentInclude:string;
    secondaryColor: string;
    organizerDetails:string;
    heats: IHeat[];
    customPage: CustomPageModel,
    contactImage: string,
    medicalLinks: ILink[];
    priceDates: string[];
    sponsors: ISponsor[];
    termLinks: ILink[];
    showParticipants: number;
    participationMedal: number;
    eventType: string;
    logo: string;
    terms: string;
    ceremonyTime: string;
    registrationUrl: string;
    participantsListUrl: string;
    resultsUrl: string;
    endDate: string;
    isRegistrationInEventDay: boolean;
    status: string;
    coverImages: string[];
    gallery: string;
    generalGallery: string;
    wazeDirection?: string | null;
    showMaps:number,
    gtmId?: string,
    tavTeken: number
}

