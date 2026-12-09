// Evita enlaces peligrosos (javascript:, data:, http sin cifrar).
export function safeUrl(url) {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' ? u.href : '#'
  } catch {
    return '#'
  }
}

export function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
