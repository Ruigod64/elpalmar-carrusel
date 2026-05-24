# 📋 Brief: Carrusel Digital para Menú de Negocio

## 🎯 Objetivo
Crear un carrusel fullscreen profesional de imágenes (platillos y bebidas) que se reproduzca automáticamente en las pantallas del negocio con animaciones suaves y funcionalidad offline.

---

## 📋 Requisitos Funcionales

### Display Principal
- **Fullscreen**: Ocupa toda la pantalla sin barras, bordes ni controles visibles
- **Ciclo automático**: Cada imagen se muestra por 5 segundos, luego transiciona a la siguiente
- **Transiciones variadas**: Cada slide usa una transición DIFERENTE de forma aleatoria (ver lista abajo)
- **Loop infinito**: Al terminar la última foto, regresa a la primera
- **Duración de transición**: ~1.0-1.5 segundos dependiendo del tipo de efecto

### Tipos de Transiciones (Variación Aleatoria)
Cada vez que avanza a la siguiente imagen, se elige UNA transición al azar de esta lista:

1. **Fade In/Out** - Desvanecimiento suave (opacidad)
2. **Slide Left** - Desliza hacia la izquierda (la nueva entra por la derecha)
3. **Slide Right** - Desliza hacia la derecha (la nueva entra por la izquierda)
4. **Slide Up** - Desliza hacia arriba (la nueva entra por abajo)
5. **Slide Down** - Desliza hacia abajo (la nueva entra por arriba)
6. **Zoom In** - Zoom de la imagen (pequeño a grande) con fade
7. **Zoom Out** - Zoom inverso (grande a pequeño) con fade
8. **Rotate** - Giro 3D con perspectiva (rotación eje Y)
9. **Flip** - Volteo tipo tarjeta (flip 3D en eje X)
10. **Blur & Fade** - Desenfoque progresivo + fade
11. **Scale Pulse** - Pequeño pulso de escala antes de fadeout
12. **Diagonal Slide** - Diagonal en esquina (arriba-izq a abajo-der)
13. **Ripple** - Efecto onda/rizo desde el centro
14. **Split** - Se divide en dos mitades y separa
15. **Swipe** - Deslice tipo móvil (cortina que barre)
16. **Bounce** - Efecto rebote al entrar/salir
17. **Skew** - Distorsión sesgada 3D
18. **Color Wash** - Transición de color oscuro que barre
19. **Mosaic** - Efecto pixelado que se desmorona
20. **Curtain** - Efecto cortina que se abre/cierra

### Características de la Variación
- **Selección aleatoria**: Cada transición se elige al azar (sin repetir la anterior)
- **Duración consistente**: Todas las transiciones duran entre 1.0-1.5 segundos (sin afectar el ciclo de 5 segundos)
- **Smooth performance**: Usar CSS animations/transforms para máximo rendimiento (GPU-accelerated)
- **Sin jarring**: Todas las transiciones deben ser suaves y profesionales (nada brusco)

### Imágenes
- Soportar múltiples formatos: JPG, PNG, WebP
- Las imágenes se cargan desde una carpeta relativa (`/fotos/`)
- Cada imagen tiene un nombre descriptivo (ej: "Ceviche Fresco", "Margarita Premium")
- Las imágenes deben escalar correctamente sin distorsión, centradas en la pantalla

### Información Visual
- **Título de la imagen**: Mostrar debajo de la foto (nombre del platillo/bebida)
- **Contador**: "1 / 15" (imagen actual vs total)
- **Barra de progreso**: Animada en la parte inferior, muestra cuánto tiempo falta para la siguiente imagen

### Controles (Subtiles en Pantalla)
- Botones en la esquina inferior derecha (pequeños, semi-transparentes):
  - ⏮ Anterior
  - ⏸ Pausa/Reproducir
  - ⏭ Siguiente
- Controles por teclado: Flechas izq/der (navegar), Espacio (pausa)
- Controles deben ser semi-transparentes cuando no se usan

### Fallback Offline (Service Worker + Caché)

#### Funcionamiento con Internet (Online)
- El carrusel se carga desde Cloudflare Pages (URL: https://carrusel.angiemon.com)
- Descarga automáticamente:
  - HTML (carrusel.html)
  - JavaScript/CSS
  - Todas las imágenes de la carpeta `/fotos/`
- El Service Worker (sw.js) cachea todo localmente en el navegador
- Las fotos se guardan en el almacenamiento local del dispositivo

#### Funcionamiento sin Internet (Offline)
- **Requisito previo**: La pantalla debe haber cargado con internet al menos una vez
- Una vez cacheado, funciona completamente sin conexión:
  - El carrusel sigue ciclando automáticamente
  - Todas las fotos se muestran desde el caché local
  - Navegación (anterior/siguiente) funciona perfectamente
  - Funciona indefinidamente sin internet
- No consume datos de red (todo local)
- Velocidad máxima (carga desde almacenamiento del dispositivo)

#### Actualización de Contenido
- Si actualizas una foto en Cloudflare:
  - La pantalla detecta cambios la próxima vez que tenga internet
  - Service Worker descarga automáticamente la nueva versión
  - Sin necesidad de tocar la pantalla
- Si cambias el array IMAGES (agregar/quitar fotos):
  - Necesitas hacer git push a GitHub
  - Cloudflare Pages redeploy automático
  - La pantalla sincroniza en la siguiente conexión

#### Manejo de Caché
- **Caché de larga duración**: Las imágenes se guardan hasta que se actualicen
- **Limpiar caché**: Si necesitas forzar una actualización:
  - Abre Developer Tools (F12)
  - Application → Service Workers → Unregister
  - O simplemente vacía el caché del navegador
- **Validación**: El Service Worker usa cache-first strategy (local primero, luego online)

---

## 🎨 Diseño & Estilo

### Colores
- **Fondo**: Degradado oscuro (#1a1a1a a #2d2d2d)
- **Texto**: Blanco (#ffffff)
- **Sombras**: Negras con opacidad (box-shadow para profundidad)
- **Barra de progreso**: Gradiente naranja/dorado (#ff6b35 a #f7931e)
- **Botones**: Vidrio esmerilado (rgba con backdrop-filter blur)

### Tipografía
- **Título imagen**: 28px, peso 600, text-shadow
- **Contador**: 14px, color gris (#aaa)
- **Fuente general**: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI')

### Responsividad
- La solución debe funcionar en cualquier resolución (desde 720p hasta 4K)
- Las imágenes se escalan automáticamente manteniendo aspect ratio
- Controles se adaptan a pantalla pequeña/grande

---

## 📁 Estructura de Archivos

```
carrusel/
├── carrusel.html          # HTML principal + CSS + JS todo en uno
├── sw.js                  # Service Worker para caché offline
├── fotos/
│   ├── ceviche.jpg
│   ├── margarita.jpg
│   ├── tacos.jpg
│   └── ... (todas las fotos)
└── README.md              # Instrucciones de setup
```

---

## ⚙️ Configuración

### Array de Imágenes (dentro del HTML)
Las imágenes se deben definir como un array de objetos en JavaScript:

```javascript
const IMAGES = [
    { url: 'ceviche.jpg', name: 'Ceviche Fresco' },
    { url: 'margarita.jpg', name: 'Margarita Premium' },
    { url: 'tacos.jpg', name: 'Tacos al Pastor' },
    { url: 'mojito.jpg', name: 'Mojito Helado' },
    // ... agregar todas
];
```

### Constantes Configurables
```javascript
const SLIDE_DURATION = 5000;        // 5 segundos por imagen
const TRANSITION_DURATION = 1200;   // Duración promedio de transición
const IMAGE_FOLDER = 'fotos/';      // Ruta relativa a las fotos

// Array de transiciones disponibles (selección aleatoria)
const TRANSITIONS = [
    'fade', 'slideLeft', 'slideRight', 'slideUp', 'slideDown',
    'zoomIn', 'zoomOut', 'rotate', 'flip', 'blurFade',
    'scalePulse', 'diagonalSlide', 'ripple', 'split', 'swipe',
    'bounce', 'skew', 'colorWash', 'mosaic', 'curtain'
];
```

### Sistema de Transiciones Aleatorias
El carrusel debe implementar un selector de transiciones que:
- Elige UNA transición al azar de la lista anterior
- Evita repetir la misma transición dos veces seguidas
- Aplica una clase CSS diferente según la transición elegida
- Cada transición tiene su propia animación CSS (GPU-accelerated)
- La duración de la transición se mantiene consistente (~1.2s)

```javascript
// Lógica de selección sin repetición
let lastTransition = null;

function getRandomTransition() {
    let newTransition;
    do {
        newTransition = TRANSITIONS[Math.floor(Math.random() * TRANSITIONS.length)];
    } while (newTransition === lastTransition && TRANSITIONS.length > 1);
    lastTransition = newTransition;
    return newTransition;
}
```

---

## 🚀 Deployment en Cloudflare Pages

### Pasos:
1. Crear repo en GitHub con los archivos (carrusel.html, sw.js, carpeta fotos/)
2. En Cloudflare Pages: Conectar repo de GitHub
3. Settings:
   - Framework: None
   - Build command: (dejar vacío)
   - Build output directory: /
4. Deploy automático en cada push
5. URL final: `https://carrusel-angiemon.pages.dev` (o similar)

---

## 🔍 Funcionalidades Extra (Opcional)

- [ ] Control remoto vía URL (ej: `?pause=true&slide=3`)
- [ ] Analytics: Contar cuánto tiempo se muestra cada foto
- [ ] Modo kiosko: Bloquear teclas (excepto ESC)
- [ ] Rotación automática de carpeta de fotos desde Drive
- [ ] Sonido ambiente (muy bajito, loop)

---

## 📝 Notas Importantes

### Performance
- Las imágenes deben estar optimizadas para web (~100-200KB máximo cada una)
- El Service Worker debe funcionar sin retrasos
- Sin lag en las transiciones (usar CSS animations, no JS)

### Compatibilidad
- Chrome, Edge, Firefox (navegadores modernos)
- Sin soporte obligatorio para IE (ya está deprecated)

### Seguridad
- Sin requests externas innecesarias
- Service Worker bien documentado
- CORS headers configurados correctamente en Cloudflare

### Service Worker (Implementación Crítica)
El Service Worker debe:
1. **Registrarse automáticamente** en el HTML (sin errores)
2. **Implementar cache-first strategy**:
   - Primero intenta cargar desde caché local
   - Si no está en caché y hay internet, descarga de Cloudflare
   - Guarda en caché para futuras cargas
3. **Cachear todo en la instalación**:
   - HTML (carrusel.html)
   - Todas las imágenes de /fotos/
   - CSS y JavaScript
4. **Actualizar caché inteligentemente**:
   - Si una imagen cambia, detecta y descarga la nueva versión
   - No borra el caché a menos que se actualice
5. **Manejo de errores**:
   - Si no hay internet y no hay caché = mostrar mensaje amigable
   - Log de errores en consola para debugging
6. **Compatibilidad**:
   - Funciona en Chrome, Edge, Firefox (navegadores modernos)
   - Fallback graceful en navegadores sin soporte (aunque sea raro)

### UX
- Pantalla de carga inicial mínima
- Transiciones suaves y profesionales
- Controles no intrusivos (aparecen si haces hover/clic)
- Sin flickering, sin saltos, sin parpadeos

### Implementación de Transiciones CSS
Cada transición debe tener su propio keyframe animation:
- **transition-fade**: Cambio de opacidad (0 → 1 → 0)
- **transition-slideLeft**: TranslateX(-100% → 0)
- **transition-slideRight**: TranslateX(100% → 0)
- **transition-slideUp**: TranslateY(100% → 0)
- **transition-slideDown**: TranslateY(-100% → 0)
- **transition-zoomIn**: Scale(0.5 → 1) + fade
- **transition-zoomOut**: Scale(1.5 → 1) + fade
- **transition-rotate**: RotateY(90deg → 0) con perspective
- **transition-flip**: RotateX(90deg → 0) con perspective
- **transition-blurFade**: Blur(10px → 0) + opacity fade
- **transition-scalePulse**: Scale(0.9 → 1 → 0.95) con fade
- **transition-diagonalSlide**: Translate diagonal (-100%, 100%) → (0, 0)
- **transition-ripple**: Radial gradient animation desde centro
- **transition-split**: ClipPath que divide y expande
- **transition-swipe**: Clip-path cortina que barre
- **transition-bounce**: Cubic-bezier bouncy easing
- **transition-skew**: SkewX o SkewY transform
- **transition-colorWash**: Overlay color que barre (pseudoelemento)
- **transition-mosaic**: Clip-path con múltiples polígonos
- **transition-curtain**: Clip-path circular que expande

Todas deben usar:
- `will-change: opacity, transform` para GPU acceleration
- `transform-origin` apropiado según el efecto
- `backface-visibility: hidden` para 3D transforms
- Duración: 1.0-1.5s (ajustable por transición)

---

## 📊 Entregables

1. **carrusel.html** - HTML + CSS + JavaScript todo integrado
2. **sw.js** - Service Worker para caché offline
3. **README.md** - Instrucciones de setup y customización
4. **Carpeta fotos/** - Con ejemplos de fotos

---

## 💬 Instrucciones para Claude Code

Usa este brief para:
1. Crear el HTML fullscreen con todas las funcionalidades
2. Implementar Service Worker para funcionar offline
3. Optimizar para pantallas grandes (1080p, 1440p, 4K)
4. Asegurar que las transiciones sean suaves sin lag
5. Crear README con instrucciones claras de deployment

**No incluyas:**
- Backend/servidor Node.js (solo frontend)
- Bases de datos (solo array de imágenes en JS)
- Dependencias externas innecesarias

---

## 🎬 Próximos Pasos (Después de Claude Code)

1. Recopilar todas las fotos del cliente
2. Renombrar fotos según el array IMAGES
3. Crear repo en GitHub
4. Conectar a Cloudflare Pages
5. Configurar en las pantallas del negocio
6. Testing de offline mode

---

**Creado para:** angiemon.com menú digital
**Cliente:** [Nombre del negocio]
**Fecha:** 2026-05-23
