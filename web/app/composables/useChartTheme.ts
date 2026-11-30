// Chart colors come from the active preset tokens and are re-read when the color mode changes.
function readPalette() {
  return {
    series1: themeColor('--accent-alt'),
    series2: themeColor('--accent'),
    areaFrom: themeColor('--accent-alt', 0.22),
    areaTo: themeColor('--accent-alt', 0),
    text: themeColor('--ink-muted'),
    strong: themeColor('--ink-primary'),
    grid: themeColor('--border-subtle'),
    surface: themeColor('--bg-surface'),
    border: themeColor('--border-strong'),
  }
}

export function useChartTheme() {
  const colorMode = useColorMode()
  const palette = shallowRef(readPalette())
  watch(() => colorMode.value, () => { palette.value = readPalette() }, { flush: 'post' })
  return palette
}
