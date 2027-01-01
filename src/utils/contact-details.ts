const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g

// the api sends one text that may hold a phone, an email or both, and the text "None" when there is nothing
export const getContactDetails = (text?: string) => {
    const source = (text || '').trim()
    const emails = source.match(EMAIL) || []
    const rest = source.replace(EMAIL, ' ').replace(/\s+/g, ' ').replace(/^[\s,;|/-]+|[\s,;|/-]+$/g, '')
    const phone = /\d/.test(rest) ? rest : ''

    // "09-7640836/7/8" lists several extensions, only the first number can be dialled
    const dial = phone.split(/[/,;|]/)[0].replace(/[^\d+*]/g, '')

    return { phone, dial, emails }
}
