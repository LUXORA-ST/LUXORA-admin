const DARK_TEXT = '#292524'
const LIGHT_TEXT = '#FFFFFF'

function parseHexColor(hex: string): [number, number, number] | null {
  const normalized = hex.trim().replace('#', '')
  if (normalized.length === 3) {
    return normalized.split('').map((character) => {
      const value = Number.parseInt(character + character, 16)
      return Number.isNaN(value) ? 0 : value
    }) as [number, number, number]
  }
  if (normalized.length === 6) {
    const red = Number.parseInt(normalized.slice(0, 2), 16)
    const green = Number.parseInt(normalized.slice(2, 4), 16)
    const blue = Number.parseInt(normalized.slice(4, 6), 16)
    if ([red, green, blue].some((value) => Number.isNaN(value))) return null
    return [red, green, blue]
  }
  return null
}

function toLinearChannel(value: number): number {
  const channel = value / 255
  return channel <= 0.03928
    ? channel / 12.92
    : Math.pow((channel + 0.055) / 1.055, 2.4)
}

export function getContrastTextColor(background: string): string {
  const rgb = parseHexColor(background)
  if (!rgb) return DARK_TEXT

  const [red, green, blue] = rgb.map(toLinearChannel)
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue
  return luminance > 0.48 ? DARK_TEXT : LIGHT_TEXT
}
