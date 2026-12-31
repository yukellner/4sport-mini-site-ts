export interface IHtmlLink {
    url: string
    /** The link's own words, when it stands on a line by itself */
    name?: string
}

const URL_PATTERN = /https?:\/\/[^\s<>"']+/gi
const BLOCKS = 'p, div, li, td, h1, h2, h3, h4, h5, h6'

const hasText = (text: string | null) => !!text?.replace(/\s+/g, '')

// Line breaks that were next to a removed address would leave an empty line
const trimBreaks = (block: Element) => {
    const isVisible = (range: Range) => hasText(range.toString())
    block.querySelectorAll('br').forEach(br => {
        const before = br.ownerDocument.createRange()
        before.setStart(block, 0)
        before.setEndBefore(br)
        const after = br.ownerDocument.createRange()
        after.setStartAfter(br)
        after.setEnd(block, block.childNodes.length)
        if (!isVisible(before) || !isVisible(after)) br.remove()
    })
}

/**
 * Takes the web links out of a rich text field, so they can be shown as buttons. Finds both real links and addresses
 * pasted as plain text. Words that belong to a sentence stay in the text.
 */
export const extractLinks = (html: string): { html: string, links: IHtmlLink[] } => {
    const { body } = new DOMParser().parseFromString(html, 'text/html')
    const links: IHtmlLink[] = []
    const add = (url: string, name?: string) => {
        if (!links.some(link => link.url === url)) links.push({ url, name })
    }

    body.querySelectorAll('a[href]').forEach(anchor => {
        const url = anchor.getAttribute('href')!.trim()
        if (!/^https?:\/\//i.test(url)) return
        const block = anchor.closest(BLOCKS) || body
        const text = (anchor.textContent || '').replace(/\s+/g, ' ').trim()
        const isAddress = /^(https?:\/\/|www\.)\S+$/i.test(text)
        const isWholeLine = text === (block.textContent || '').replace(/\s+/g, ' ').trim()

        add(url, isWholeLine && !isAddress && text ? text : undefined)
        if (isAddress || isWholeLine) anchor.remove()
        else anchor.replaceWith(...Array.from(anchor.childNodes))
        trimBreaks(block)
    })

    const walker = body.ownerDocument.createTreeWalker(body, NodeFilter.SHOW_TEXT)
    const texts: Text[] = []
    while (walker.nextNode()) texts.push(walker.currentNode as Text)
    texts.filter(text => text.data.search(URL_PATTERN) >= 0).forEach(text => {
        const block = text.parentElement?.closest(BLOCKS) || body
        text.data = text.data.replace(URL_PATTERN, address => {
            const url = address.replace(/[.,;:!?)\]]+$/, '')
            add(url)
            return address.slice(url.length)
        })
        trimBreaks(block)
    })

    return { html: body.innerHTML, links }
}
