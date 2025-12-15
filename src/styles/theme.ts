const theme = {
  colors: {
    primary: '#1976d2',
    muted: '#6b7280',
    bg: '#f5f7fb',
    card: '#ffffff',
    success: '#16a34a',
    danger: '#dc2626',
    text: '#0f172a',
    invertedText: '#ffffff'
  },
  radius: {
    small: '6px',
    normal: '8px',
    large: '12px'
  },
  shadows: {
    light: '0 6px 18px rgba(15,23,42,0.06)',
    medium: '0 10px 30px rgba(2,6,23,0.12)'
  },
  spacing: (n: number) => `${n * 4}px`
}

export default theme
