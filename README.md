# Renacer — Maternidad con amor

Landing page en React (Vite) para **Renacer**, un espacio de acompañamiento a mamás con guías y
cursos sobre lactancia, cuidado del bebé y bienestar materno. Reconstruida a partir del diseño de
referencia en [`reference/`](reference/).

## Requisitos

- Node.js 18+ y npm

## Cómo ejecutar

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo → http://localhost:5173
npm run build    # build de producción en dist/
npm run preview  # previsualizar el build de producción
```

## Estructura

```
src/
  App.jsx                 Ensambla todas las secciones + las ondas divisorias
  main.jsx                Punto de entrada de React
  index.css               Tokens de diseño, animaciones y estilos de todas las secciones
  data/content.js         Contenido editable (stats, valores, productos, temas, testimonios)
  components/
    Navbar.jsx            Navegación fija con menú hamburguesa en móvil
    Hero.jsx              Sección principal con blob animado y tarjetas flotantes
    Values.jsx            Los 3 valores (Empatía, Acompañamiento, Transformación)
    About.jsx             "Sobre mí"
    Products.jsx          Las 4 tarjetas de programas (ebook, curso, guías)
    Topics.jsx            Chips de temas cubiertos
    Testimonials.jsx      Testimonios de mamás
    CTA.jsx               Llamado a la acción final
    Footer.jsx            Pie con navegación y redes sociales
    Wave.jsx              Onda SVG decorativa entre secciones
    Icons.jsx             Iconos SVG reutilizables
public/uploads/logo.svg   Logo de Renacer
```

## Personalización

La mayor parte del texto vive en [`src/data/content.js`](src/data/content.js): precios (`$XX`),
descripciones, testimonios y temas. Los colores de la marca están como variables CSS en
[`:root`](src/index.css) (`--terracotta`, `--cream`, `--peach`, etc.).

Marcadores de posición pendientes de reemplazar por contenido real:

- **`[Tu Nombre]`** y la foto en la sección "Sobre mí" ([`About.jsx`](src/components/About.jsx)).
- **`$XX`** — los precios de cada programa ([`content.js`](src/data/content.js)).
- Los enlaces `href="#"` de compra y de redes sociales (Instagram/TikTok).
