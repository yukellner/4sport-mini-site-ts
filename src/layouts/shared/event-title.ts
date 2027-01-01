/** Splits "מרוץ כפר סבא 2027", so the year can get its own line and the race's name stays together */
export const splitTitle = (description: string): { name: string, year?: string } => {
    const match = /^(.*\S)\s+(20\d\d)$/.exec(description.trim())
    return match ? { name: match[1], year: match[2] } : { name: description.trim() }
}
