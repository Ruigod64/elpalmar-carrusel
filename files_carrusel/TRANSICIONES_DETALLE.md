# 🎬 Catálogo de Transiciones - Carrusel Digital

## 20 Transiciones Diferentes (Selección Aleatoria)

### 1. **Fade In/Out** 
Desvanecimiento clásico. La imagen anterior se desvanece mientras la nueva aparece.
```
Animación: opacity 0 → 1 → 0
Duración: 1.2s
Efecto: Suave, elegante, profesional
```

### 2. **Slide Left**
Desliza la imagen saliente hacia la izquierda, la nueva entra desde la derecha.
```
Animación: translateX(-100%) → 0
Duración: 1.0s
Efecto: Dinámico, moderno
```

### 3. **Slide Right**
Desliza hacia la derecha, la nueva entra desde la izquierda.
```
Animación: translateX(100%) → 0
Duración: 1.0s
Efecto: Espejo de slideLeft
```

### 4. **Slide Up**
Desliza hacia arriba, la nueva entra por abajo (tipo carrusel vertical).
```
Animación: translateY(100%) → 0
Duración: 1.0s
Efecto: Como revista siendo hojeada
```

### 5. **Slide Down**
Desliza hacia abajo, la nueva entra por arriba.
```
Animación: translateY(-100%) → 0
Duración: 1.0s
Efecto: Inverso de slideUp
```

### 6. **Zoom In**
La imagen se acerca (zoom) mientras aparece. Efecto "acercarse a la cámara".
```
Animación: scale(0.5 → 1) + opacity fade
Duración: 1.3s
Efecto: Dramático, atrae atención
```

### 7. **Zoom Out**
La imagen se aleja (zoom inverso) mientras desaparece. Efecto "alejarse de la cámara".
```
Animación: scale(1.5 → 1) + opacity fade
Duración: 1.3s
Efecto: Inverso de zoomIn
```

### 8. **Rotate 3D**
Giro 3D sobre eje Y (rotateY). La imagen rota como dándose la vuelta.
```
Animación: rotateY(90deg → 0) con perspective
Duración: 1.2s
Efecto: Tridimensional, moderno
```

### 9. **Flip 3D**
Volteo tipo tarjeta sobre eje X. Parece que la imagen se voltea como papel.
```
Animación: rotateX(90deg → 0) con perspective
Duración: 1.2s
Efecto: Como dar vuelta una página
```

### 10. **Blur & Fade**
La imagen se desenfoca progresivamente mientras se desvanece.
```
Animación: filter blur(0 → 10px) + opacity fade
Duración: 1.1s
Efecto: Suave, cinematográfico
```

### 11. **Scale Pulse**
Pequeño pulso de escala (expand → contract) antes de desvanecerse.
```
Animación: scale(1 → 1.1 → 0.95 → 0)
Duración: 1.2s
Efecto: Como un latido antes de desaparecer
```

### 12. **Diagonal Slide**
Desliza en diagonal desde la esquina superior izquierda hacia abajo-derecha.
```
Animación: translate(-100%, 100%) → (0, 0)
Duración: 1.0s
Efecto: Dinámico, energético
```

### 13. **Ripple (Onda)**
Efecto onda/rizo expandiéndose desde el centro de la imagen.
```
Animación: radial-gradient animado desde centro
Duración: 1.1s
Efecto: Como piedra en agua, hipnotizante
```

### 14. **Split**
La imagen se divide en dos mitades que se separan en direcciones opuestas.
```
Animación: clip-path que expande horizontalmente
Duración: 1.0s
Efecto: Abre como cortina en medio
```

### 15. **Swipe (Deslice Móvil)**
Efecto tipo deslice de móvil, como cortina que barre de un lado.
```
Animación: clip-path inset animation (barre desde derecha → izquierda)
Duración: 1.0s
Efecto: Familiar para usuarios móviles
```

### 16. **Bounce (Rebote)**
La imagen entra con un efecto de rebote. Suave easing bouncy.
```
Animación: cubic-bezier(0.68, -0.55, 0.265, 1.55) + translate
Duración: 1.2s
Efecto: Energético, divertido
```

### 17. **Skew 3D**
Distorsión sesgada 3D en perspectiva. La imagen se sesga mientras transiciona.
```
Animación: skewX o skewY (±30deg) con opacity
Duración: 1.1s
Efecto: Dinámico, moderno
```

### 18. **Color Wash (Barrida de Color)**
Un color oscuro barre sobre la imagen hacia la siguiente.
```
Animación: Pseudoelemento overlay que barre (left → right)
Duración: 1.0s
Efecto: Suave, transición suave entre fotos
```

### 19. **Mosaic (Mosaico)**
Efecto pixelado/mosaico que se desmorona revelanda la nueva imagen.
```
Animación: clip-path con múltiples polígonos que desaparecen
Duración: 1.2s
Efecto: Artístico, único
```

### 20. **Curtain (Cortina)**
Efecto cortina circular que se expande desde el centro.
```
Animación: clip-path circular que expande (radius 0 → 150%)
Duración: 1.1s
Efecto: Como spotlight que revela la siguiente imagen
```

---

## Implementación Técnica

### Selector Aleatorio (JavaScript)
```javascript
const TRANSITIONS = [
    'fade', 'slideLeft', 'slideRight', 'slideUp', 'slideDown',
    'zoomIn', 'zoomOut', 'rotate', 'flip', 'blurFade',
    'scalePulse', 'diagonalSlide', 'ripple', 'split', 'swipe',
    'bounce', 'skew', 'colorWash', 'mosaic', 'curtain'
];

let lastTransition = null;

function getRandomTransition() {
    let newTransition;
    do {
        newTransition = TRANSITIONS[Math.floor(Math.random() * TRANSITIONS.length)];
    } while (newTransition === lastTransition && TRANSITIONS.length > 1);
    lastTransition = newTransition;
    return newTransition;
}

// En cada cambio de slide:
const transition = getRandomTransition();
slide.className = `carousel-slide transition-${transition}`;
```

### CSS Keyframes (Ejemplo: Fade)
```css
@keyframes transitionFade {
    0% { opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { opacity: 0; }
}

.carousel-slide.transition-fade {
    animation: transitionFade 1.2s ease-in-out forwards;
    will-change: opacity;
}
```

### CSS Keyframes (Ejemplo: Zoom In)
```css
@keyframes transitionZoomIn {
    0% { opacity: 0; transform: scale(0.5); }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { opacity: 0; transform: scale(1); }
}

.carousel-slide.transition-zoomIn {
    animation: transitionZoomIn 1.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    will-change: opacity, transform;
    transform-origin: center;
}
```

### CSS Keyframes (Ejemplo: Slide Left)
```css
@keyframes transitionSlideLeft {
    0% { opacity: 1; transform: translateX(0); }
    95% { opacity: 1; }
    100% { opacity: 0; transform: translateX(-100%); }
}

.carousel-slide.transition-slideLeft {
    animation: transitionSlideLeft 1.0s ease-in-out forwards;
    will-change: transform, opacity;
}
```

---

## Consideraciones de Rendimiento

- ✅ Usar `transform` y `opacity` (GPU-accelerated)
- ✅ Agregar `will-change` para optimización
- ✅ Usar `backface-visibility: hidden` para 3D
- ❌ Evitar `top`, `left`, `width`, `height` (disparan reflow)
- ✅ Todos los keyframes en CSS (no JS animations)
- ✅ Testear en pantallas grandes (sin lag)

---

## Variación Sin Monotonía

Cada transición se selecciona **aleatoriamente sin repetir** la anterior, lo que significa:
- El usuario nunca ve dos transiciones iguales seguidas
- Mantiene el visual fresco e interesante
- No aburre después de verlo muchas veces
- Parece que hay "inteligencia" en la selección

---

**Próximos pasos:** Claude Code implementará todos estos keyframes y el selector aleatorio.
