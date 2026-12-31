/**
 * The paragraphs of a rich text field from the API, as plain text. The fields hold html pasted from other
 * places, so only the text is taken: no foreign styles on the page, and no markup that could run code.
 */
export const getParagraphs = (html: string | null | undefined): string[] => {
    if (!html) return []
    const withBreaks = html
        .replace(/[\r\n]+/g, /<(p|div|br|li|h\d)\b/i.test(html) ? ' ' : '\n')
        .replace(/<br\s*\/?>|<\/(p|div|li|h\d)>/gi, '\n')
    const text = new DOMParser().parseFromString(withBreaks, 'text/html').body.textContent || ''
    return text.split('\n').map(line => line.replace(/\s+/g, ' ').trim()).filter(Boolean)
}

/** The html itself, or undefined when it has no visible text. */
export const getFilledHtml = (html?: string | null): string | undefined =>
    html && getParagraphs(html).length > 0 ? html : undefined
