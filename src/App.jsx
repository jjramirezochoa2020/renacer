import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Values from './components/Values'
import About from './components/About'
import Products from './components/Products'
import Topics from './components/Topics'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Wave from './components/Wave'
import StartRoute from './pages/StartRoute'
import Cart from './pages/Cart'
import EbookDownload from './pages/EbookDownload'

const CREAM = '#FDF6F0'
const PEACH = '#FEF0E4'
const TERRACOTTA = '#C97E5A'
const INK = '#3D1C08'

// Páginas internas por URL (Vercel reescribe todas las rutas a index.html)
const PAGES = {
  '/iniciar-ruta': StartRoute,
  '/carrito': Cart,
  '/descargar-ebook': EbookDownload,
}

function Landing() {
  return (
    <>
      <Hero />
      <Wave variant={1} bg={CREAM} fill={PEACH} />

      <Values />
      <Wave variant={2} bg={PEACH} fill={CREAM} />

      <About />
      <Wave variant={3} bg={CREAM} fill={PEACH} />

      <Products />
      <Wave variant={4} bg={PEACH} fill={CREAM} />

      <Topics />
      <Wave variant={5} bg={CREAM} fill={PEACH} />

      <Testimonials />
      <Wave variant={6} bg={PEACH} fill={TERRACOTTA} />

      <CTA />
      <Wave variant={7} bg={TERRACOTTA} fill={INK} />
    </>
  )
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = PAGES[path]

  return (
    <>
      <Navbar />
      <main>
        {Page ? (
          <>
            <Page />
            <Wave variant={7} bg={CREAM} fill={INK} />
          </>
        ) : (
          <Landing />
        )}
      </main>
      <Footer />
    </>
  )
}
