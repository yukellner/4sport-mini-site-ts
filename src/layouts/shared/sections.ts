import { IEvent } from "../../models/Event"

export type SectionPath = 'enrollment' | 'details' | 'maps' | 'gallery' | 'contact'

/** The parts of the site, in menu order. In a one-page layout the path is also the section's id */
export const getPageSections = (event: IEvent): { path: SectionPath, label: string }[] => {
    const sections: { path: SectionPath, label: string }[] = [
        { path: 'enrollment', label: 'הרשמה' },
        { path: 'details', label: 'פרטים מלאים' },
        { path: 'maps', label: 'מפות ומסלולים' },
        { path: 'gallery', label: 'גלריה' },
        { path: 'contact', label: 'צור קשר' },
    ]
    return sections.filter(({ path }) => path !== 'maps' || event.showMaps)
}
