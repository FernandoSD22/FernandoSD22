# 🎮 Nandx Sensibility - Generador Profesional de Sensibilidad Free Fire

## 📋 Descripción

Aplicación web profesional para generar configuraciones de sensibilidad personalizadas para Free Fire, basadas en el dispositivo, RAM, DPI y estilo de juego del usuario.

## 🚀 Características

### ✨ Funcionalidades Principales
- **Detección automática de dispositivos**: Base de datos con más de 25 dispositivos populares
- **Análisis profundo**: DPI nativo, ancho DP, resolución y categoría del dispositivo
- **Cálculo personalizado**: Algoritmo que considera RAM, DPI, botón de disparo y estilo de sensibilidad
- **6 valores de sensibilidad**: General, Punto Rojo, Mira 2x, Mira 4x, AWM, Cámara 360
- **Rango 0-200**: Compatible con el sistema actual de Free Fire
- **DPI optimizado**: Cálculo inteligente del mejor DPI para cada dispositivo
- **Consejos personalizados**: Tips específicos según la configuración elegida

### 🎨 Diseño
- **Minimalista y elegante**: Inspirado en diseños premium
- **Completamente responsive**: Se adapta perfectamente a móviles, tablets y desktop
- **Animaciones suaves**: Transiciones y efectos visuales profesionales
- **Paleta de colores tierra**: #c4a57b (primary), #2c2c2c (dark), #faf8f5 (light)

### ⚡ Interactividad
- **Scroll suave**: Navegación fluida entre secciones
- **Animaciones al scroll**: Elementos aparecen progresivamente
- **Efecto parallax**: En la sección hero
- **Botón scroll to top**: Aparece automáticamente al hacer scroll
- **Validación de formulario**: Feedback inmediato al usuario
- **Loading animado**: Simulación de análisis profesional

## 📁 Estructura de Archivos

```
nandx-sensibility/
│
├── index.html          # Página principal
├── style.css           # Estilos completos y responsive
├── script.js           # JavaScript con todas las interacciones
└── README.md          # Este archivo
```

## 🛠️ Instalación

### Opción 1: Uso Local
1. Descarga todos los archivos (index.html, style.css, script.js)
2. Coloca los tres archivos en la misma carpeta
3. Abre `index.html` en tu navegador favorito

### Opción 2: Servidor Web
1. Sube los archivos a tu servidor web
2. Asegúrate de que los tres archivos estén en el mismo directorio
3. Accede a través de tu dominio

### Opción 3: GitHub Pages (Gratis)
1. Crea un repositorio en GitHub
2. Sube los tres archivos
3. Activa GitHub Pages en la configuración
4. Tu sitio estará disponible en: `https://tuusuario.github.io/nombre-repo`

## 💻 Uso

### Para el Usuario Final
1. **Abre la aplicación** en tu navegador
2. **Scroll hacia abajo** o haz clic en "↓ COMENZAR ↓"
3. **Completa el formulario**:
   - Ingresa el nombre de tu dispositivo (ej: "Honor X7B")
   - Indica cuánta RAM tiene (ej: 8)
   - Selecciona si quieres DPI optimizado o nativo
   - Elige si crear un botón de disparo nuevo o usar uno existente
   - Selecciona tu estilo de sensibilidad (Baja, Media, Alta, etc.)
4. **Haz clic en "Generar Sensibilidad"**
5. **Espera el análisis** (2-3 segundos)
6. **Revisa tus resultados**:
   - Valores de sensibilidad personalizados
   - DPI recomendado (si elegiste optimizado)
   - Consejos específicos para tu configuración

### Para Desarrolladores

#### Personalizar Colores
Edita las variables CSS en `style.css`:
```css
:root {
    --color-primary: #c4a57b;    /* Color principal */
    --color-dark: #2c2c2c;       /* Color oscuro */
    --color-light: #faf8f5;      /* Color claro */
    /* ... más variables */
}
```

#### Añadir Nuevos Dispositivos
Edita la base de datos en `script.js`:
```javascript
const deviceDatabase = {
    'nombre dispositivo': {
        dpi: 423,
        dpWidth: 423,
        screen: '6.8"',
        processor: 'Snapdragon 680',
        category: 'mid',
        resolution: '1080x2412'
    },
    // Añade más dispositivos aquí
};
```

#### Ajustar Algoritmo de Sensibilidad
Modifica los valores base en `script.js`:
```javascript
const baseGeneral = 100;
const basePuntoRojo = 85;
const baseX2 = 70;
// ... etc
```

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome/Edge (versión 90+)
- ✅ Firefox (versión 88+)
- ✅ Safari (versión 14+)
- ✅ Opera (versión 76+)
- ✅ Navegadores móviles (iOS Safari, Chrome Mobile)

### Dispositivos
- ✅ Desktop (Windows, macOS, Linux)
- ✅ Tablets (iPad, Android tablets)
- ✅ Smartphones (iOS, Android)

### Resoluciones Probadas
- 📱 Mobile: 320px - 768px
- 📱 Tablet: 768px - 1024px
- 💻 Desktop: 1024px - 1920px+

## 🎯 Características Técnicas

### CSS
- Variables CSS para fácil personalización
- Flexbox y CSS Grid para layouts
- Animaciones con @keyframes
- Media queries para responsive design
- Prefijos para compatibilidad
- Print styles incluidos

### JavaScript
- Vanilla JS (sin dependencias)
- Event delegation
- Intersection Observer API para animaciones
- Smooth scroll nativo
- Debouncing para optimización
- LocalStorage listo (comentado)

## 🔧 Funciones JavaScript Principales

```javascript
// Detección de dispositivo
detectDevice(deviceName)

// Generación de sensibilidad
generateSensitivity(formData)

// Cálculo de DPI óptimo
calculateOptimalDPI(deviceName, nativeDPI, ram)

// Animaciones al scroll
initScrollAnimations()

// Validación de formulario
validateForm()
```

## 📊 Base de Datos de Dispositivos

Incluye 25+ dispositivos populares:
- Honor (X7B, X7, X8)
- Samsung Galaxy (A54, A34, S23, S24)
- Xiaomi (Redmi Note 13/12, Poco X6/F5)
- iPhone (15, 14, 13)
- OPPO, Vivo, Realme, Motorola, OnePlus
- Google Pixel, ASUS ROG Phone

## 🎨 Paleta de Colores

```css
Primary:   #c4a57b (Dorado tierra)
Dark:      #2c2c2c (Negro carbón)
Light:     #faf8f5 (Crema)
Gray:      #7a7a7a (Gris medio)
White:     #ffffff (Blanco)
```

## ⚙️ Configuración Avanzada

### Activar LocalStorage (opcional)
Para guardar las configuraciones del usuario, descomenta las líneas en `script.js`:
```javascript
// Guardar
// localStorage.setItem('lastConfig', JSON.stringify(formData));

// Recuperar
// const savedConfig = JSON.parse(localStorage.getItem('lastConfig'));
```

### Añadir Google Analytics
Agrega antes del cierre de `</head>` en `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=TU-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'TU-ID');
</script>
```

## 🐛 Solución de Problemas

### Los estilos no cargan
- Verifica que `style.css` esté en la misma carpeta que `index.html`
- Revisa la consola del navegador (F12) para errores
- Asegúrate de que la ruta en el `<link>` sea correcta

### El JavaScript no funciona
- Verifica que `script.js` esté en la misma carpeta
- Abre la consola (F12) y busca errores
- Asegúrate de que el navegador tenga JavaScript activado

### No se ven las fuentes
- Verifica tu conexión a internet (las fuentes cargan desde Google Fonts)
- Como respaldo, el sistema usará fuentes del sistema

## 📈 Próximas Mejoras (Roadmap)

- [ ] Sistema de guardado de configuraciones (LocalStorage)
- [ ] Exportar configuración como PDF
- [ ] Compartir configuración en redes sociales
- [ ] Modo oscuro/claro
- [ ] Soporte multi-idioma
- [ ] Comparador de sensibilidades
- [ ] Biblioteca de configuraciones populares

## 👨‍💻 Créditos

- **Diseño**: Inspirado en diseños minimalistas premium
- **Tipografía**: Google Fonts (Cormorant Garamond, Montserrat)
- **Desarrollo**: Nandx Sensibility Team

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:
1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para reportar bugs o sugerir mejoras, por favor abre un issue en el repositorio.

---

**Desarrollado con ❤️ para la comunidad de Free Fire**

🎮 ¡Que tengas buenas partidas! 🔥
