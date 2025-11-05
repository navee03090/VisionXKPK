import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enTranslations from './locales/en.json'
import urTranslations from './locales/ur.json'
import psTranslations from './locales/ps.json'

// Detect language from localStorage or browser
const getInitialLanguage = () => {
  const savedLanguage = localStorage.getItem('visionx-language')
  if (savedLanguage) return savedLanguage
  
  const browserLang = navigator.language || navigator.userLanguage
  if (browserLang.startsWith('ur')) return 'ur'
  if (browserLang.startsWith('ps')) return 'ps'
  return 'en'
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslations },
      ur: { translation: urTranslations },
      ps: { translation: psTranslations }
    },
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already escapes values
    },
    react: {
      useSuspense: false
    }
  })

// Update HTML dir and lang attributes
const updateDocumentAttributes = (lng) => {
  document.documentElement.lang = lng
  document.documentElement.dir = lng === 'ur' ? 'rtl' : 'ltr'
}

// Initial update
updateDocumentAttributes(getInitialLanguage())

// Update on language change
i18n.on('languageChanged', (lng) => {
  updateDocumentAttributes(lng)
  localStorage.setItem('visionx-language', lng)
})

export default i18n

