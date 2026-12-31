import { IEvent } from "../models/Event";
import { IHeat } from "../models/Heat";
import { ISection } from "../models/Section";
import { getDistance } from "./heat-name";

type Gender = 'male' | 'female'

export interface ICategoryGroup {
    title: string;
    categories: string[];
}

export interface IHeatCategories {
    title: string;
    groups: ICategoryGroup[];
}

interface ICategory {
    name: string;
    genders: Set<Gender>;
}

// the gender words in a category's description, and the neutral word that replaces them
const GENDER_WORDS: Record<string, { gender: Gender, neutral: string }> = {
    'גברים': { gender: 'male', neutral: '' },
    'נשים': { gender: 'female', neutral: '' },
    'נערים': { gender: 'male', neutral: 'נוער' },
    'נערות': { gender: 'female', neutral: 'נוער' },
    'ילדים': { gender: 'male', neutral: 'ילדים' },
    'ילדות': { gender: 'female', neutral: 'ילדים' },
    'בנים': { gender: 'male', neutral: 'ילדים' },
    'בנות': { gender: 'female', neutral: 'ילדים' },
}

const GROUP_TITLES = { both: 'גברים ונשים', male: 'גברים', female: 'נשים' }

// "נשים 40-44" => { name: "40-44", gender: "female" }. No gender when it isn't clear, and then the name stays as is
const parseCategory = (description: string): { name: string, gender?: Gender } => {
    const words = description.trim().split(/\s+/)
    const genderWords = words.filter(word => GENDER_WORDS[word])
    if (genderWords.length !== 1) return { name: words.join(' ') }

    const { gender, neutral } = GENDER_WORDS[genderWords[0]]
    const name = words.map(word => word === genderWords[0] ? neutral : word).filter(Boolean).join(' ')
    return { name, gender }
}

// the same category for men and for women becomes one category with both genders
const mergeCategories = (sections: ISection[]): ICategory[] => {
    const categories = new Map<string, ICategory>()
    sections.forEach(section => {
        const { name, gender } = parseCategory(section.description)
        const category = categories.get(name) || { name, genders: new Set<Gender>() }
        if (gender) category.genders.add(gender)
        categories.set(name, category)
    })
    return Array.from(categories.values())
}

const groupByGender = (categories: ICategory[]): ICategoryGroup[] => {
    const namesOf = (isInGroup: (genders: Set<Gender>) => boolean) =>
        categories.filter(category => isInGroup(category.genders)).map(category => category.name || 'כללי')

    return [
        { title: GROUP_TITLES.both, categories: namesOf(genders => genders.size === 2) },
        { title: GROUP_TITLES.male, categories: namesOf(genders => genders.size === 1 && genders.has('male')) },
        { title: GROUP_TITLES.female, categories: namesOf(genders => genders.size === 1 && genders.has('female')) },
        { title: '', categories: namesOf(genders => genders.size === 0) },
    ].filter(group => group.categories.length > 0)
}

// a heat without categories is left out
const getSeparateHeats = (heats: IHeat[]): IHeatCategories[] => {
    const shownHeats = heats.filter(heat => !heat.amami)
        .map(heat => ({ title: heat.description.trim(), categories: mergeCategories(heat.sections ?? []) }))
    const allCategories = shownHeats.flatMap(heat => heat.categories)
    const emptyHeatTitles = shownHeats.filter(heat => heat.categories.length === 0).map(heat => heat.title)

    return shownHeats.map(({ title, categories }) => {
        // some events list the category of one heat (e.g. handcycles) under another heat - show it only in its own.
        // Its name is the name of the heat, so only the genders are left to show
        if (categories.length === 0) {
            const misplaced = allCategories.filter(category => category.name === title)
            return { title, groups: groupByGender(misplaced).filter(group => group.title).map(group => ({ ...group, categories: [] })) }
        }
        return { title, groups: groupByGender(categories.filter(category => !emptyHeatTitles.includes(category.name))) }
    }).filter(({ groups }) => groups.length > 0)
}

// Events whose heats with categories all run one distance and share one list of categories
const SINGLE_LIST_EVENTS = ['kfarsaba']

// One list for all the runners, and after it the heats that have a category of their own (e.g. handcycles)
const getSingleList = (heats: IHeat[], distance: string): IHeatCategories[] => {
    const categories = mergeCategories(heats.flatMap(heat => heat.sections ?? []))
    const heatNames = heats.map(heat => heat.description)
    const isOwnHeat = ({ name }: ICategory) => name !== '' && heatNames.some(heatName => heatName.includes(name))

    return [
        { title: `ריצה ${distance} ק"מ`, groups: groupByGender(categories.filter(category => !isOwnHeat(category))) },
        ...categories.filter(isOwnHeat).map(({ name, genders }) => ({
            title: `${name} ${distance} ק"מ`,
            groups: [{ title: '', categories: [genders.has('male') && GROUP_TITLES.male, genders.has('female') && GROUP_TITLES.female].filter(Boolean) as string[] }]
        }))
    ].filter(({ groups }) => groups.some(group => group.categories.length > 0))
}

export const getHeatsCategories = ({ codeName, heats }: IEvent): IHeatCategories[] => {
    const withCategories = heats.filter(heat => !heat.amami && heat.sections?.length)
    const distance = withCategories[0] && getDistance(withCategories[0].description)
    const isSingleList = SINGLE_LIST_EVENTS.includes(codeName) && distance && withCategories.every(heat => getDistance(heat.description) === distance)

    return isSingleList
        ? getSingleList(heats.filter(heat => !heat.amami && getDistance(heat.description) === distance), distance)
        : getSeparateHeats(heats).map(heat => ({ ...heat, title: `מקצה ${heat.title}` }))
}
