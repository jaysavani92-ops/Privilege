import { defineStore } from 'pinia'
import { ref } from 'vue'

export const THEMES = [
  {
    id: 'prayosha-executive',
    name: 'Prayosha Executive Light',
    mode: 'Signature Enterprise',
    tagline: 'Crisp Daylight Canvas, Steel Navy Command & Warm Gold',
    badge: 'Default Suite',
    isDark: false,
    appBg: '#f8fafc',
    navBg: '#243859',
    navBorder: 'rgba(148, 163, 184, 0.28)',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
    accentColor: '#d97706',
    accentGradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    swatches: ['#f8fafc', '#243859', '#f59e0b'],
    icon: 'Crown',
    description: 'Clean enterprise daylight workspace with pure white cards, steel-navy command bars, and warm gold action highlights.'
  },
  {
    id: 'alpine-pure',
    name: 'Alpine Porcelain & Cobalt',
    mode: 'Modern Light',
    tagline: 'Ultra-Clean Swiss Enterprise Minimalist',
    badge: 'Crisp Light',
    isDark: false,
    appBg: '#f8fafc',
    navBg: '#1e2e4a',
    navBorder: '#e2e8f0',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
    accentColor: '#2563eb',
    accentGradient: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    swatches: ['#f8fafc', '#ffffff', '#2563eb'],
    icon: 'Sparkles',
    description: 'Razor-sharp enterprise light mode with pure white cards, crisp slate borders, and cobalt blue accents.'
  },
  {
    id: 'sandstone-terracotta',
    name: 'Desert Sandstone & Copper',
    mode: 'Artisanal Warm Light',
    tagline: 'Gujarati Cultural Heritage & Festivity',
    badge: 'Heritage Warm',
    isDark: false,
    appBg: '#faf7f2',
    navBg: '#1c1512',
    navBorder: 'rgba(234, 88, 12, 0.25)',
    cardBg: '#ffffff',
    cardBorder: '#eaddd0',
    accentColor: '#ea580c',
    accentGradient: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)',
    swatches: ['#faf7f2', '#ffffff', '#ea580c'],
    icon: 'Sun',
    description: 'Artisanal warm hospitality theme inspired by Gujarati heritage, sandstone tones, and spiced copper.'
  },
  {
    id: 'regal-gold',
    name: 'Regal Obsidian & Gold',
    mode: 'Dark Luxury',
    tagline: '5-Star Luxury Banquet & Black-Tie Gala',
    badge: 'Luxury Dark',
    isDark: true,
    appBg: '#090d16',
    navBg: '#05070c',
    navBorder: 'rgba(217, 119, 6, 0.3)',
    cardBg: '#111726',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    accentColor: '#f59e0b',
    accentGradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    swatches: ['#090d16', '#111726', '#f59e0b'],
    icon: 'Crown',
    description: 'Deep obsidian dark mode with solid cards, 24K gold accents, and high-contrast typography.'
  },
  {
    id: 'emerald-forest',
    name: 'Emerald Pavilion & Lawn',
    mode: 'Botanical Dark',
    tagline: 'Lush 45,000 Sq.Ft Lawn & Garden Weddings',
    badge: 'Outdoor Lawn',
    isDark: true,
    appBg: '#041610',
    navBg: '#020d09',
    navBorder: 'rgba(16, 185, 129, 0.3)',
    cardBg: '#0a231b',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    accentColor: '#10b981',
    accentGradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    swatches: ['#041610', '#0a231b', '#10b981'],
    icon: 'Trees',
    description: 'Deep forest botanical dark theme combining rich pine tones with mint and champagne accents.'
  }
]

export const useThemeStore = defineStore('theme', () => {
  const getInitialTheme = () => {
    const saved = localStorage.getItem('prayosha_theme_v3')
    if (saved && THEMES.some(t => t.id === saved)) {
      return saved
    }
    return 'prayosha-executive'
  }

  const currentThemeId = ref(getInitialTheme())

  const setCategoryTheme = (themeId) => {
    const valid = THEMES.find(t => t.id === themeId)
    if (valid) {
      currentThemeId.value = themeId
      localStorage.setItem('prayosha_theme_v3', themeId)
      applyThemeToDom(themeId)
    }
  }

  const cycleTheme = () => {
    const currentIndex = THEMES.findIndex(t => t.id === currentThemeId.value)
    const nextIndex = (currentIndex + 1) % THEMES.length
    setCategoryTheme(THEMES[nextIndex].id)
  }

  const currentTheme = () => {
    return THEMES.find(t => t.id === currentThemeId.value) || THEMES[0]
  }

  const applyThemeToDom = (themeId) => {
    document.documentElement.setAttribute('data-theme', themeId)
    document.body.setAttribute('data-theme', themeId)
  }

  applyThemeToDom(currentThemeId.value)

  return {
    themes: THEMES,
    currentThemeId,
    currentTheme,
    setCategoryTheme,
    cycleTheme,
    applyThemeToDom
  }
})
