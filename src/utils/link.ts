/** A usable address from the API, or undefined when it is empty. Adds the https:// that is sometimes left out. */
export const toHref = (url?: string | null): string | undefined => {
    const address = url?.trim()
    if (!address) return undefined
    return /^https?:\/\//i.test(address) ? address : `https://${address}`
}
