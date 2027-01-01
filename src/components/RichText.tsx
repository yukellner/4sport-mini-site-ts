import React, { ReactNode } from "react"
import { tidyText } from "../utils/tidy-text"

/**
 * Shows an html field from the API in the site's own design. The fields are written in an editor and often pasted
 * from Word, with colors, fonts and indents of their own, so only the structure is kept: headings, lists, links,
 * images and bold words. Building elements instead of injecting the html also keeps scripts out of the page.
 */

const MAX_HEADING_LENGTH = 60
const BLOCK_TAGS = 'p, div, ul, ol, table, h1, h2, h3, h4, h5, h6, blockquote'

type Block =
    | { type: 'heading' | 'paragraph' | 'item', element: Element }
    | { type: 'list', ordered: boolean, items: Element[] }
    | { type: 'table', element: Element }
    | { type: 'text', text: string }

const cleanText = (node: Node) => (node.textContent || '').replace(/\s+/g, ' ').trim()

const styleOf = (element: Element) => element.getAttribute('style') || ''

const isBold = (element: Element) => /^(STRONG|B)$/.test(element.tagName) || /font-weight:\s*(bold|[6-9]00)/i.test(styleOf(element))

const isUnderlined = (element: Element) => element.tagName === 'U' || /text-decoration[^;]*underline/i.test(styleOf(element))

const everyText = (root: Element, test: (element: Element) => boolean): boolean => {
    const check = (node: Node, matched: boolean): boolean => {
        if (node.nodeType === Node.TEXT_NODE) return matched || !cleanText(node)
        if (!(node instanceof Element)) return true
        return Array.from(node.childNodes).every(child => check(child, matched || test(node)))
    }
    return check(root, false)
}

// A short line that is underlined from end to end is how headings are written in the editor
const isHeading = (element: Element) => {
    if (/^H[1-6]$/.test(element.tagName)) return true
    const { length } = cleanText(element)
    return length <= MAX_HEADING_LENGTH && !element.querySelector('a[href], img') && everyText(element, isUnderlined)
}

const getBlocks = (root: Element): Block[] => Array.from(root.childNodes).flatMap((node): Block[] => {
    if (!(node instanceof Element)) {
        const text = cleanText(node)
        return node.nodeType === Node.TEXT_NODE && text ? [{ type: 'text', text }] : []
    }
    if (/^(SCRIPT|STYLE)$/.test(node.tagName)) return []
    if (!cleanText(node) && !node.querySelector('img') && node.tagName !== 'IMG') return []
    if (/^(UL|OL)$/.test(node.tagName)) {
        return [{ type: 'list', ordered: node.tagName === 'OL', items: Array.from(node.children) }]
    }
    if (node.tagName === 'TABLE') return [{ type: 'table', element: node }]
    if (node.querySelector(BLOCK_TAGS)) return getBlocks(node)
    // Word writes its lists as paragraphs with this style
    if (/mso-list:\s*l\d/i.test(styleOf(node))) return [{ type: 'item', element: node }]
    return [{ type: isHeading(node) ? 'heading' : 'paragraph', element: node }]
})

const safeUrl = (url: string | null, protocols: RegExp) => url && protocols.test(url.trim()) ? url.trim() : undefined

const renderInline = (node: Node, key: number, keepBold: boolean): ReactNode => {
    if (node.nodeType === Node.TEXT_NODE) return tidyText((node.textContent || '').replace(/\s+/g, ' '))
    if (!(node instanceof Element) || /^(SCRIPT|STYLE)$/.test(node.tagName)) return null

    if (node.tagName === 'BR') return <br key={key} />
    if (node.tagName === 'IMG') {
        const src = safeUrl(node.getAttribute('src'), /^https?:/i)
        return src && <img key={key} src={src} alt={node.getAttribute('alt') || ''} width={node.getAttribute('width') || undefined} loading="lazy" />
    }

    const children = renderChildren(node, keepBold)
    if (node.tagName === 'A') {
        const href = safeUrl(node.getAttribute('href'), /^(https?|mailto|tel):/i)
        if (href) return <a key={key} href={href} target="_blank" rel="noreferrer">{children}</a>
    }
    if (keepBold && isBold(node)) return <strong key={key}>{children}</strong>
    return <React.Fragment key={key}>{children}</React.Fragment>
}

const renderChildren = (element: Element, keepBold: boolean): ReactNode[] =>
    Array.from(element.childNodes).map((child, index) => renderInline(child, index, keepBold))

// Bold that starts in the middle of a word is a leftover of editing, not an emphasis
const hasBrokenBold = (element: Element) => Array.from(element.querySelectorAll('*')).some(child =>
    isBold(child) && /^\S/.test(child.textContent || '') && /[^\s([{"'-]$/.test(child.previousSibling?.textContent || ''))

// A line that is bold from end to end looks like the lines around it
const renderLine = (element: Element) =>
    renderChildren(element, !everyText(element, isBold) && !hasBrokenBold(element))

// A sentence can't end with one of these words, so a list item that does goes on in the next item
const UNFINISHED = /(^|\s)(של|את|עם|על|אל|או|בין|אשר|כי)$/

const renderItems = (items: Element[]) => {
    const joined: Element[][] = []
    items.forEach(item => {
        const previous = joined[joined.length - 1]
        if (previous && UNFINISHED.test(cleanText(previous[previous.length - 1]))) previous.push(item)
        else joined.push([item])
    })
    return joined.map((parts, index) => <li key={index}>
        {parts.map((part, partIndex) => <React.Fragment key={partIndex}>{partIndex > 0 && ' '}{renderLine(part)}</React.Fragment>)}
    </li>)
}

// A field filled with plain text keeps its lines
const toHtml = (text: string) => /<[a-z][^>]*>/i.test(text) ? text : text.split(/[\r\n]+/).map(line => `<p>${line}</p>`).join('')

export const RichText: React.FC<{ html: string }> = ({ html }) => {
    const blocks = getBlocks(new DOMParser().parseFromString(toHtml(html), 'text/html').body)
    const content: ReactNode[] = []

    for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i]
        const previous = blocks[i - 1]

        if (block.type === 'item') {
            const items = [block.element]
            for (let next = blocks[i + 1]; next?.type === 'item'; next = blocks[i + 1]) {
                items.push(next.element)
                i++
            }
            content.push(<ul key={i}>{renderItems(items)}</ul>)
        } else if (block.type === 'list') {
            const items = renderItems(block.items)
            content.push(block.ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>)
        } else if (block.type === 'table') {
            content.push(<div key={i} className="table-wrap"><table className="data-table"><tbody>
                {Array.from(block.element.querySelectorAll('tr')).map((row, index) =>
                    <tr key={index}>{Array.from(row.children).map((cell, cellIndex) => <td key={cellIndex}>{renderLine(cell)}</td>)}</tr>)}
            </tbody></table></div>)
        } else if (block.type === 'text') {
            content.push(<p key={i}>{tidyText(block.text)}</p>)
        } else if (block.type === 'heading') {
            // a heading right under another one introduces the lines after it
            content.push(previous?.type === 'heading'
                ? <p key={i}><strong>{cleanText(block.element)}</strong></p>
                : <h2 key={i}>{cleanText(block.element).replace(/\s*:$/, '')}</h2>)
        } else {
            content.push(<p key={i}>{renderLine(block.element)}</p>)
        }
    }

    return <div className="rich-text">{content}</div>
}
