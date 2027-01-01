/** The hue of the event's color (0-360), or undefined for black, white and grays */
export const getHue = (): number | undefined => {
    const [r, g, b] = getComputedStyle(document.documentElement).getPropertyValue('--backgroundColorRgb').split(',').map(Number)
    const max = Math.max(r, g, b), range = max - Math.min(r, g, b)
    if (!range) return undefined
    const sector = max === r ? (g - b) / range : max === g ? 2 + (b - r) / range : 4 + (r - g) / range
    return Math.round((sector * 60 + 360) % 360)
}
