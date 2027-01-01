import React from "react"
import { getParagraphs } from "../utils/html-text"
import { tidyText } from "../utils/tidy-text"

const MAX_HEADING_LENGTH = 40

const isHeading = (line: string) => line.endsWith(':') && line.length <= MAX_HEADING_LENGTH

/** A plain text field from the API as tidy notes: empty lines are dropped, and a short line ending with ":" is a heading. */
export const TextNotes: React.FC<{ text: string }> = ({ text }) => {
    const sections: { heading?: string, lines: string[] }[] = []
    getParagraphs(text).map(tidyText).forEach(line => {
        if (isHeading(line)) sections.push({ heading: line.replace(/\s*:$/, ''), lines: [] })
        else if (sections.length) sections[sections.length - 1].lines.push(line)
        else sections.push({ lines: [line] })
    })

    return (
        <div className="text-notes">
            {sections.map(({ heading, lines }, index) => <section key={index}>
                {heading && <h3>{heading}</h3>}
                {lines.length > 1
                    ? <ul>{lines.map((line, lineIndex) => <li key={lineIndex}>{line}</li>)}</ul>
                    : lines.map((line, lineIndex) => <p key={lineIndex}>{line}</p>)}
            </section>)}
        </div>
    )
}
