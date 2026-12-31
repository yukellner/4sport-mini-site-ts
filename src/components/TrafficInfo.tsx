import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFileLines } from "@fortawesome/free-solid-svg-icons"
import { extractLinks } from "../utils/html-links"
import { getFilledHtml } from "../utils/html-text"
import { RichText } from "./RichText"

/** The traffic arrangements text, with every link in it shown as a button that opens the file. */
export const TrafficInfo: React.FC<{ html: string }> = ({ html }) => {
    const { html: text, links } = extractLinks(html)
    const unnamed = links.filter(link => !link.name)

    return (
        <>
            {links.length > 0 && <div className="traffic-files">
                {links.map(link =>
                    <a className="btn btn-outline" href={link.url} key={link.url} target="_blank" rel="noreferrer">
                        <FontAwesomeIcon icon={faFileLines} />
                        {link.name || `לפתיחת קובץ הסדרי התנועה${unnamed.length > 1 ? ` ${unnamed.indexOf(link) + 1}` : ''}`}
                    </a>
                )}
            </div>}
            {getFilledHtml(text) && <RichText html={text} />}
        </>
    )
}
