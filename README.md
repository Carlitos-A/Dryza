# Dryza Panels

Sitio web corporativo de **Dryza Panels** — paneles de cielo y revestimientos
arquitectónicos decorativos anti-humedad — construido con **Astro** y
**Tailwind CSS**.

Corporate marketing website showcasing decorative anti-moisture ceiling
systems, product collections, and installation solutions.

## Secciones

- **Home** — presentación de la marca y propuesta de valor.
- **Beneficios** — por qué elegir paneles anti-humedad frente a soluciones
  tradicionales.
- **Comparativa** — tabla comparativa contra alternativas del mercado.
- **Diseños** — catálogo de colecciones de diseños (`/disenos/[slug]`,
  rutas dinámicas generadas por colección).
- **Contacto** — formulario de contacto.

## Detalle de servicios

Astro genera `/services/[slug]/` desde `src/features/services/services.ts`.
La plantilla está en `src/pages/services/[slug].astro`. El componente
`ServiceGallery.astro`, su lógica y los estilos viven en `src/features/services/`.

1. Duplica una entrada en `services.ts`. Asigna un `slug` único para la URL, una
   `key` única para las imágenes y el número que se mostrará en el menú.
2. Actualiza los textos en inglés, el alcance, los pasos, la descripción SEO
   y las preguntas frecuentes opcionales. En `related` usa las claves de otros
   servicios. Los textos marcados con `REVISAR CON DRYZA` requieren confirmación.
3. Añade las fotos en `src/assets/images/service-gallery/<key>/`. Se ordenan
   de mayor a menor por número de archivo, por ejemplo `10.jpg`, `2.jpg`,
   `1.jpg`. Usa `photoAlts` para describir cada foto por nombre de archivo.
   Puedes añadir una portada en `src/assets/images/hero-slides/<key>.jpg`.
   En su ausencia se usa la primera foto disponible o la imagen predeterminada.
4. Comprueba la página con `pnpm dev`. Para actualizar el sitio estático,
   vuelve a compilar con `pnpm build` y publica la carpeta `dist/`.

Define `SITE_URL` en el entorno de compilación con la URL pública completa
para generar enlaces canónicos y vistas previas con URL absoluta. En Vercel
también se admite `VERCEL_PROJECT_PRODUCTION_URL` como alternativa.

## Tecnologías

- **Astro** — sitio estático de marketing: entrega HTML con cero JS por
  defecto e hidrata solo lo interactivo (islas). Ideal para velocidad y SEO.
- **Tailwind CSS** — estilos utility-first, consistentes y mantenibles.
- **TypeScript** — tipado en configuración y componentes.

## Arquitectura

Estructura *Screaming Architecture*: las carpetas gritan qué hace la
aplicación, no qué framework la construye.

```text
src/
├─ pages/        # Rutas: index, contacto, disenos/[slug], 404
├─ layouts/      # Layouts globales
├─ features/     # Módulos funcionales (home, benefits, comparison, designs, contact)
├─ shared/       # Componentes y utilidades compartidas
└─ assets/       # Imágenes, iconos y recursos
```

Cada feature agrupa sus componentes, de modo que agregar una sección nueva no
toca código de las demás.

## Desarrollo

```bash
pnpm install
pnpm dev      # servidor local
pnpm build    # build de producción
```


## Rendimiento

Usa Node 24, pnpm y Chrome instalado. Para comprobar el sitio compilado ejecuta
`pnpm build` y después `pnpm perf`. El segundo comando levanta y cierra una
vista previa local. Mide los bytes comprimidos de las respuestas antes de
interactuar, con una sesión nueva de Chrome por página y dispositivo. No incluye
cabeceras, el recorrido completo por la página ni los scripts que sirve Vercel
solo en el despliegue.

- Presupuesto inicial de 800 KB en móvil, 600 KB para diseños y 1.200 KB en escritorio.
- Hasta 100 KB de JS y 50 KB de CSS externos. MapLibre se descarga al acercarse al mapa.
- La primera pantalla debe solicitar una sola foto del carrusel. En las pruebas también
  se abre el menú, se avanza en el carrusel, se verifica el mapa estático con movimiento
  reducido y se amplían fotos de la galería.
- Los originales de los paneles están en `src/assets/images/panels/originals/`.
  Para nuevos paneles coloca un único archivo por slug en `src/assets/images/panels/`.
  Usa WebP con transparencia para imágenes de píxeles y SVG para vectores reales.

Cada pull request ejecuta estas pruebas y Lighthouse CI. Puedes repetir Lighthouse
con `npx --yes @lhci/cli@0.17.0 collect` y `npx --yes @lhci/cli@0.17.0 assert`.
La configuración toma la mediana de tres ejecuciones por ruta. El control falla si
CLS supera 0,1. Advierte si LCP supera 2,5 s, el bloqueo total supera 200 ms o
la puntuación baja de 90. Los informes quedan en `.lighthouseci/`.

Para medir visitantes reales, habilita Speed Insights en el proyecto de Vercel
y comprueba que el despliegue entrega `/_vercel/speed-insights/script.js`.
Revisa el percentil 75 de LCP, CLS e INP por página y dispositivo después de
publicar. El objetivo de INP es 200 ms o menos.
