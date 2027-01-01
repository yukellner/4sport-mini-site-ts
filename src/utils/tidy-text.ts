/** Fixes the spacing of a text from the API, without changing its words. */
export const tidyText = (text: string) => text
    // a range such as 06:30-09:30 stays on one line
    .replace(/(\d)-(?=\d)/g, '$1\u2060-\u2060')
    // a period or comma belongs next to the word before it
    .replace(/\s+([.,])(?=\s|$)/g, '$1')
    .replace(/\s+,(?=[א-ת])/g, ', ')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    // ק "מ is one word
    .replace(/ק\s*(["״])\s*מ(?![א-ת])/g, 'ק$1מ')
