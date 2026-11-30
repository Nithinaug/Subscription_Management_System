// Resolves a CSS color token to a plain color string, for libraries that cannot read CSS variables.
export function themeColor(token: string, alpha = 1): string {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(token).trim()
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  const opacity = (a / 255) * alpha
  if (opacity >= 1) return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
  return `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(3)})`
}
