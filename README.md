# El Palmar — Carrusel Digital

Carrusel fullscreen para pantallas de negocio. 126 imágenes, 20 transiciones aleatorias, funciona offline.

---

## Estructura de archivos

```
elpalmar-carrusel/
├── carrusel.html          ← App principal (todo en uno)
├── sw.js                  ← Service Worker (caché offline)
├── assets/
│   └── carrusel-palmar/   ← 126 imágenes
└── README.md
```

---

## Actualizar nombres de platillos

Edita el array `IMAGES` en `carrusel.html`:

```js
{ url: 'IMG_2975.JPG', name: 'Ceviche Fresco' },
{ url: 'IMG_2976.JPG', name: 'Margarita Premium' },
```

`name: ''` = sin etiqueta (útil para gráficos que ya tienen texto).

---

## Configuración rápida

En `carrusel.html`, al inicio del script:

```js
const SLIDE_DURATION      = 5000;   // segundos por imagen (ms)
const TRANSITION_DURATION = 1200;   // duración transición (ms)
const IMAGE_FOLDER        = 'assets/carrusel-palmar/';
```

---

## Deployment en Cloudflare Pages

### 1. Crear repo en GitHub

```bash
git init
git add .
git commit -m "init: carrusel el palmar"
git remote add origin https://github.com/TU_USUARIO/elpalmar-carrusel.git
git push -u origin main
```

### 2. Conectar a Cloudflare Pages

1. Entra a [pages.cloudflare.com](https://pages.cloudflare.com)
2. **Create a project → Connect to Git**
3. Selecciona el repo `elpalmar-carrusel`
4. Configuración:
   - **Framework preset:** None
   - **Build command:** *(dejar vacío)*
   - **Build output directory:** `/`
5. Click **Save and Deploy**

### 3. URL resultante

```
https://elpalmar-carrusel.pages.dev
```

O configura un dominio personalizado desde el dashboard de Cloudflare.

### 4. Actualizar contenido

Cualquier `git push` dispara un redeploy automático:

```bash
git add .
git commit -m "update: nuevas fotos enero"
git push
```

---

## Funcionar offline

**Requisito:** La pantalla debe cargar con internet al menos una vez.

Después de esa primera carga, el Service Worker cachea todo localmente. El carrusel funciona sin conexión indefinidamente.

### Forzar actualización del caché

Si cambiaste imágenes y la pantalla no actualiza:

1. Abre `sw.js`
2. Cambia `elpalmar-v1` → `elpalmar-v2`
3. Haz `git push`

O desde la pantalla: F12 → Application → Service Workers → Unregister → Recargar.

---

## Controles

| Acción             | Control                    |
|--------------------|----------------------------|
| Siguiente imagen   | `→` o botón `▶`            |
| Imagen anterior    | `←` o botón `◀`            |
| Pausar/Reproducir  | `Espacio` o botón `⏸`       |

Botones aparecen en esquina inferior derecha (semi-transparentes, se revelan al hover).

---

## Transiciones disponibles (20)

`fade` · `slideLeft` · `slideRight` · `slideUp` · `slideDown` · `zoomIn` · `zoomOut` · `rotate` · `flip` · `blurFade` · `scalePulse` · `diagonalSlide` · `ripple` · `split` · `swipe` · `bounce` · `skew` · `colorWash` · `mosaic` · `curtain`

Selección aleatoria sin repetir la misma dos veces seguidas.

---

## Compatibilidad

Chrome, Edge, Firefox (versiones modernas). Optimizado para 1080p, 1440p, 4K.
