// Google Analytics 4 (gtag.js). Solo se carga si VITE_GA_ID está definido.
const GA_ID = import.meta.env.VITE_GA_ID

export function initAnalytics() {
  if (!GA_ID) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

// Evento personalizado, p. ej. trackEvent('click_cta', { section: 'hero' })
export function trackEvent(name, params = {}) {
  if (window.gtag) window.gtag('event', name, params)
}
