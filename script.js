// ============================================
// NANDX SENSIBILITY - JAVASCRIPT INTERACTIVO
// ============================================

// ----- VARIABLES GLOBALES -----
let detectedDevice = null;

// Base de datos de dispositivos
const deviceDatabase = {
    'honor x7b': { dpi: 423, dpWidth: 423, screen: '6.8"', processor: 'Snapdragon 680', category: 'mid', resolution: '1080x2412' },
    'honor x7': { dpi: 395, dpWidth: 412, screen: '6.74"', processor: 'Snapdragon', category: 'mid', resolution: '1080x2388' },
    'honor x8': { dpi: 412, dpWidth: 412, screen: '6.7"', processor: 'Snapdragon 680', category: 'mid', resolution: '1080x2400' },
    'samsung galaxy a54': { dpi: 450, dpWidth: 412, screen: '6.4"', processor: 'Exynos 1380', category: 'mid-high', resolution: '1080x2340' },
    'samsung galaxy a34': { dpi: 450, dpWidth: 412, screen: '6.6"', processor: 'MediaTek', category: 'mid', resolution: '1080x2340' },
    'samsung galaxy s23': { dpi: 516, dpWidth: 412, screen: '6.1"', processor: 'Snapdragon 8 Gen 2', category: 'high', resolution: '1080x2340' },
    'samsung galaxy s24': { dpi: 516, dpWidth: 412, screen: '6.2"', processor: 'Snapdragon 8 Gen 3', category: 'high', resolution: '1080x2340' },
    'xiaomi redmi note 13': { dpi: 395, dpWidth: 393, screen: '6.67"', processor: 'Snapdragon 685', category: 'mid', resolution: '1080x2400' },
    'xiaomi redmi note 12': { dpi: 395, dpWidth: 393, screen: '6.67"', processor: 'Snapdragon 685', category: 'mid', resolution: '1080x2400' },
    'xiaomi poco x6': { dpi: 446, dpWidth: 393, screen: '6.67"', processor: 'Snapdragon 7s Gen 2', category: 'mid-high', resolution: '1220x2712' },
    'xiaomi poco f5': { dpi: 446, dpWidth: 393, screen: '6.67"', processor: 'Snapdragon 7+ Gen 2', category: 'mid-high', resolution: '1080x2400' },
    'iphone 15': { dpi: 460, dpWidth: 393, screen: '6.1"', processor: 'A16 Bionic', category: 'high', resolution: '1179x2556' },
    'iphone 14': { dpi: 460, dpWidth: 390, screen: '6.1"', processor: 'A15 Bionic', category: 'high', resolution: '1170x2532' },
    'iphone 13': { dpi: 460, dpWidth: 390, screen: '6.1"', processor: 'A15 Bionic', category: 'high', resolution: '1170x2532' },
    'oppo reno 10': { dpi: 394, dpWidth: 412, screen: '6.7"', processor: 'MediaTek', category: 'mid', resolution: '1080x2412' },
    'oppo a78': { dpi: 405, dpWidth: 412, screen: '6.43"', processor: 'Snapdragon', category: 'mid', resolution: '1080x2400' },
    'vivo y100': { dpi: 405, dpWidth: 412, screen: '6.38"', processor: 'Snapdragon', category: 'mid', resolution: '1080x2400' },
    'vivo v29': { dpi: 452, dpWidth: 412, screen: '6.78"', processor: 'Snapdragon 778G', category: 'mid-high', resolution: '1260x2800' },
    'realme 11': { dpi: 405, dpWidth: 412, screen: '6.4"', processor: 'MediaTek', category: 'mid', resolution: '1080x2400' },
    'realme gt': { dpi: 405, dpWidth: 412, screen: '6.43"', processor: 'Snapdragon', category: 'mid-high', resolution: '1080x2400' },
    'motorola edge 40': { dpi: 446, dpWidth: 412, screen: '6.55"', processor: 'MediaTek 8020', category: 'mid-high', resolution: '1080x2400' },
    'oneplus nord': { dpi: 408, dpWidth: 412, screen: '6.43"', processor: 'Snapdragon', category: 'mid-high', resolution: '1080x2400' },
    'oneplus 11': { dpi: 525, dpWidth: 412, screen: '6.7"', processor: 'Snapdragon 8 Gen 2', category: 'high', resolution: '1440x3216' },
    'google pixel 8': { dpi: 428, dpWidth: 412, screen: '6.2"', processor: 'Google Tensor G3', category: 'high', resolution: '1080x2400' },
    'asus rog phone': { dpi: 395, dpWidth: 412, screen: '6.78"', processor: 'Snapdragon 8 Gen', category: 'gaming', resolution: '1080x2448' }
};

// ----- INICIALIZACIÓN -----
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initScrollToTop();
    initSmoothScroll();
    initFormAnimations();
    initFormHandlers();
    addParallaxEffect();
});

// ----- ANIMACIONES AL HACER SCROLL -----
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar elementos con animación
    const elementsToAnimate = document.querySelectorAll('.form-field, .sensitivity-card, .tip-item');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in-viewport');
        observer.observe(el);
    });
}

// ----- BOTÓN SCROLL TO TOP -----
function initScrollToTop() {
    // Crear botón si no existe
    let scrollBtn = document.querySelector('.scroll-to-top');
    if (!scrollBtn) {
        scrollBtn = document.createElement('button');
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.innerHTML = '↑';
        scrollBtn.setAttribute('aria-label', 'Volver arriba');
        document.body.appendChild(scrollBtn);
    }

    // Mostrar/ocultar según scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    // Click para subir
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ----- SMOOTH SCROLL -----
function initSmoothScroll() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const container = document.querySelector('.container');
            if (container) {
                container.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// ----- ANIMACIONES DEL FORMULARIO -----
function initFormAnimations() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="number"]');
    
    inputs.forEach(input => {
        // Efecto al escribir
        input.addEventListener('input', function() {
            if (this.value) {
                this.style.borderBottomWidth = '2px';
            } else {
                this.style.borderBottomWidth = '1px';
            }
        });

        // Animación al hacer blur
        input.addEventListener('blur', function() {
            this.style.borderBottomWidth = '1px';
        });
    });

    // Animación para radio buttons
    const radioLabels = document.querySelectorAll('.radio-option label');
    radioLabels.forEach(label => {
        label.addEventListener('click', function() {
            // Efecto ripple
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 20px;
                height: 20px;
                background: rgba(255,255,255,0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ----- MANEJADORES DEL FORMULARIO -----
function initFormHandlers() {
    const form = document.getElementById('sensitivityForm');
    const deviceNameInput = document.getElementById('deviceName');
    const deviceInfo = document.getElementById('deviceInfo');
    const firePercentageGroup = document.getElementById('firePercentageGroup');
    const loading = document.getElementById('loading');
    const results = document.getElementById('results');

    // Detectar dispositivo
    if (deviceNameInput) {
        deviceNameInput.addEventListener('blur', function() {
            detectDevice(this.value);
        });

        // También detectar mientras escribe (con debounce)
        let typingTimer;
        deviceNameInput.addEventListener('input', function() {
            clearTimeout(typingTimer);
            typingTimer = setTimeout(() => {
                if (this.value.length > 3) {
                    detectDevice(this.value);
                }
            }, 500);
        });
    }

    // Mostrar/ocultar porcentaje de disparo
    const fireButtons = document.querySelectorAll('input[name="fireButton"]');
    fireButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'existing') {
                firePercentageGroup.style.display = 'block';
                firePercentageGroup.style.animation = 'slideDown 0.4s ease-out';
            } else {
                firePercentageGroup.style.display = 'none';
            }
        });
    });

    // Submit del formulario
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Validación
            if (!validateForm()) {
                return;
            }

            // Mostrar loading
            loading.classList.add('active');
            results.classList.remove('active');
            
            // Scroll a loading
            loading.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Simular análisis
            await simulateAnalysis();
            
            // Obtener datos del formulario
            const formData = getFormData();
            
            // Generar sensibilidad
            generateSensitivity(formData);
            
            // Ocultar loading y mostrar resultados
            loading.classList.remove('active');
            results.classList.add('active');
            
            // Scroll a resultados
            setTimeout(() => {
                results.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        });
    }
}

// ----- DETECCIÓN DE DISPOSITIVO -----
function detectDevice(deviceName) {
    const deviceInfo = document.getElementById('deviceInfo');
    if (!deviceInfo) return;

    deviceName = deviceName.toLowerCase().trim();
    detectedDevice = null;

    // Buscar en base de datos
    for (let key in deviceDatabase) {
        if (deviceName.includes(key)) {
            detectedDevice = deviceDatabase[key];
            break;
        }
    }

    if (detectedDevice || deviceName.length > 3) {
        deviceInfo.classList.add('active');
        
        const dpi = detectedDevice ? detectedDevice.dpi : estimateDPI(deviceName);
        const dpWidth = detectedDevice ? detectedDevice.dpWidth : 412;
        const screen = detectedDevice ? detectedDevice.screen : '6.0" - 6.7"';
        const resolution = detectedDevice ? detectedDevice.resolution : 'HD+/FHD+';
        const category = detectedDevice ? detectedDevice.category : 'mid';
        
        document.getElementById('dpiInfo').innerHTML = 
            `<strong>DPI Nativo:</strong> ${dpi} DPI | <strong>Ancho DP:</strong> ${dpWidth}dp`;
        document.getElementById('screenInfo').innerHTML = 
            `<strong>Pantalla:</strong> ${screen} | <strong>Resolución:</strong> ${resolution}`;
        document.getElementById('performanceInfo').innerHTML = 
            `<strong>Categoría:</strong> ${getCategoryName(category)} | <strong>Optimización:</strong> ${getPerformanceLevel(category)}`;
    } else {
        deviceInfo.classList.remove('active');
    }
}

// ----- FUNCIONES AUXILIARES -----
function estimateDPI(deviceName) {
    if (deviceName.includes('pro') || deviceName.includes('max') || deviceName.includes('ultra')) {
        return 460;
    } else if (deviceName.includes('lite') || deviceName.includes('go')) {
        return 360;
    }
    return 400;
}

function getCategoryName(category) {
    const categories = {
        'low': 'Gama Baja',
        'mid': 'Gama Media',
        'mid-high': 'Gama Media-Alta',
        'high': 'Gama Alta',
        'gaming': 'Gaming Profesional'
    };
    return categories[category] || 'Gama Media';
}

function getPerformanceLevel(category) {
    const performance = {
        'low': 'Gráficos Bajos-Medios',
        'mid': 'Gráficos Medios-Altos',
        'mid-high': 'Gráficos Altos',
        'high': 'Gráficos Ultra',
        'gaming': 'Máximo Rendimiento'
    };
    return performance[category] || 'Rendimiento Estándar';
}

function validateForm() {
    const deviceName = document.getElementById('deviceName').value;
    const deviceRam = document.getElementById('deviceRam').value;
    
    if (!deviceName || deviceName.trim().length < 3) {
        alert('Por favor ingresa el nombre de tu dispositivo');
        document.getElementById('deviceName').focus();
        return false;
    }
    
    if (!deviceRam || deviceRam < 2 || deviceRam > 18) {
        alert('Por favor ingresa una cantidad válida de RAM (2-18 GB)');
        document.getElementById('deviceRam').focus();
        return false;
    }
    
    return true;
}

function simulateAnalysis() {
    return new Promise(resolve => {
        setTimeout(resolve, 2500);
    });
}

function getFormData() {
    return {
        deviceName: document.getElementById('deviceName').value,
        ram: parseInt(document.getElementById('deviceRam').value),
        useDpi: document.querySelector('input[name="useDpi"]:checked').value,
        fireButton: document.querySelector('input[name="fireButton"]:checked').value,
        firePercentage: parseInt(document.getElementById('firePercentage').value) || 100,
        sensitivity: document.querySelector('input[name="sensitivity"]:checked').value
    };
}

// ----- CÁLCULO DE DPI ÓPTIMO -----
function calculateOptimalDPI(deviceName, nativeDPI, ram) {
    let baseDPI = nativeDPI || 400;
    
    // Ajuste según RAM
    let ramAdjustment = 0;
    if (ram >= 12) ramAdjustment = 15;
    else if (ram >= 8) ramAdjustment = 10;
    else if (ram >= 6) ramAdjustment = 5;
    else if (ram >= 4) ramAdjustment = 0;
    else ramAdjustment = -10;
    
    // Ajuste según categoría
    let categoryAdjustment = 0;
    if (detectedDevice) {
        if (detectedDevice.category === 'high' || detectedDevice.category === 'gaming') {
            categoryAdjustment = 10;
        } else if (detectedDevice.category === 'mid-high') {
            categoryAdjustment = 5;
        } else if (detectedDevice.category === 'low') {
            categoryAdjustment = -5;
        }
    }
    
    // DPI óptimo
    let optimalDPI = Math.round(baseDPI * 0.95 + ramAdjustment + categoryAdjustment);
    optimalDPI = Math.max(360, Math.min(480, optimalDPI));
    
    return optimalDPI;
}

// ----- FACTORES DE CÁLCULO -----
function getRamFactor(ram) {
    if (ram >= 12) return 1.10;
    if (ram >= 8) return 1.05;
    if (ram >= 6) return 1.0;
    if (ram >= 4) return 0.95;
    return 0.88;
}

function getSensitivityMultiplier(sensitivity) {
    const multipliers = {
        'baja': 0.70,
        'media-baja': 0.85,
        'media': 1.0,
        'media-alta': 1.20,
        'alta': 1.45
    };
    return multipliers[sensitivity] || 1.0;
}

// ----- GENERACIÓN DE SENSIBILIDAD -----
function generateSensitivity(data) {
    const deviceName = data.deviceName.toLowerCase();
    let nativeDPI = 400;
    let dpWidth = 412;
    
    // Obtener DPI del dispositivo
    if (detectedDevice) {
        nativeDPI = detectedDevice.dpi;
        dpWidth = detectedDevice.dpWidth;
    } else {
        nativeDPI = estimateDPI(deviceName);
    }

    // Calcular DPI final
    let finalDPI, dpiLabel;
    if (data.useDpi === 'custom') {
        finalDPI = calculateOptimalDPI(deviceName, nativeDPI, data.ram);
        dpiLabel = `${finalDPI}`;
    } else {
        finalDPI = nativeDPI;
        dpiLabel = `${finalDPI} (Nativo)`;
    }

    // Factores
    const ramFactor = getRamFactor(data.ram);
    const dpiFactor = data.useDpi === 'custom' ? 1.05 : 1.0;
    const fireFactor = data.fireButton === 'existing' ? (data.firePercentage / 100) : 1.0;
    const sensMultiplier = getSensitivityMultiplier(data.sensitivity);

    // Valores base (rango 0-200)
    const baseGeneral = 100;
    const basePuntoRojo = 85;
    const baseX2 = 70;
    const baseX4 = 60;
    const baseAWM = 50;
    const baseCamara360 = 110;

    // Calcular valores finales
    const general = Math.min(200, Math.max(0, Math.round(baseGeneral * sensMultiplier * ramFactor * dpiFactor)));
    const puntoRojo = Math.min(200, Math.max(0, Math.round(basePuntoRojo * sensMultiplier * ramFactor * dpiFactor * fireFactor)));
    const x2 = Math.min(200, Math.max(0, Math.round(baseX2 * sensMultiplier * ramFactor * dpiFactor)));
    const x4 = Math.min(200, Math.max(0, Math.round(baseX4 * sensMultiplier * ramFactor * dpiFactor)));
    const awm = Math.min(200, Math.max(0, Math.round(baseAWM * sensMultiplier * ramFactor * dpiFactor)));
    const camara360 = Math.min(200, Math.max(0, Math.round(baseCamara360 * sensMultiplier * ramFactor)));

    // Generar HTML
    displayResults(data, finalDPI, dpiLabel, nativeDPI, dpWidth, {
        general, puntoRojo, x2, x4, awm, camara360
    });
}

// ----- MOSTRAR RESULTADOS -----
function displayResults(data, finalDPI, dpiLabel, nativeDPI, dpWidth, values) {
    const results = document.getElementById('results');
    
    results.innerHTML = `
        <h2 class="results-title">Tu Configuración Personalizada</h2>
        <p class="results-subtitle">Basada en ${data.deviceName} con ${data.ram}GB RAM</p>

        ${data.useDpi === 'custom' ? `
        <div class="dpi-highlight">
            <h3>DPI Optimizado Recomendado</h3>
            <div class="dpi-value">${finalDPI}</div>
            <p class="dpi-note">Este DPI está optimizado específicamente para tu dispositivo</p>
            <p class="dpi-note" style="margin-top: 10px; font-size: 0.85em;">DPI Nativo: ${nativeDPI} | Ancho DP: ${dpWidth}dp</p>
        </div>
        ` : ''}

        <div class="sensitivity-grid">
            <div class="sensitivity-card">
                <h3>Configuración Principal</h3>
                <div class="sensitivity-item">
                    <span class="label">General</span>
                    <span class="value">${values.general}</span>
                </div>
                <div class="sensitivity-item">
                    <span class="label">Punto Rojo</span>
                    <span class="value">${values.puntoRojo}</span>
                </div>
                <div class="sensitivity-item">
                    <span class="label">Mira 2x</span>
                    <span class="value">${values.x2}</span>
                </div>
            </div>

            <div class="sensitivity-card">
                <h3>Miras & Configuración</h3>
                <div class="sensitivity-item">
                    <span class="label">Mira 4x</span>
                    <span class="value">${values.x4}</span>
                </div>
                <div class="sensitivity-item">
                    <span class="label">AWM</span>
                    <span class="value">${values.awm}</span>
                </div>
                <div class="sensitivity-item">
                    <span class="label">Cámara 360</span>
                    <span class="value">${values.camara360}</span>
                </div>
                <div class="sensitivity-item" style="border-top: 2px solid var(--color-primary); margin-top: 10px; padding-top: 20px;">
                    <span class="label">DPI</span>
                    <span class="value" style="font-size: 1.3em;">${dpiLabel}</span>
                </div>
            </div>
        </div>

        ${generateTips(data, finalDPI, nativeDPI)}
    `;
}

// ----- GENERAR TIPS -----
function generateTips(data, finalDPI, nativeDPI) {
    const sensitivity = data.sensitivity;
    const useDpi = data.useDpi;
    
    let tips = `
        <div class="tips-section">
            <h3>Consejos Personalizados</h3>
            <div class="tips-grid">
    `;

    // Tip de sensibilidad
    if (sensitivity === 'baja' || sensitivity === 'media-baja') {
        tips += `
            <div class="tip-item">
                <h4>Levantamiento de Mira</h4>
                <p>Con sensibilidad baja, realiza movimientos amplios y suaves. Desliza hacia abajo de forma constante mientras disparas. Ideal para armas de precisión.</p>
            </div>
        `;
    } else if (sensitivity === 'alta' || sensitivity === 'media-alta') {
        tips += `
            <div class="tip-item">
                <h4>Levantamiento de Mira</h4>
                <p>Con sensibilidad alta, usa toques cortos y precisos. Pequeños movimientos son suficientes. Perfecta para combates rápidos y CQC.</p>
            </div>
        `;
    } else {
        tips += `
            <div class="tip-item">
                <h4>Levantamiento de Mira</h4>
                <p>Sensibilidad equilibrada. Movimientos medianos y constantes. Versátil para todo tipo de combates y distancias.</p>
            </div>
        `;
    }

    // Tip de DPI
    if (useDpi === 'custom') {
        tips += `
            <div class="tip-item">
                <h4>Configuración DPI</h4>
                <p>Tu DPI optimizado es ${finalDPI}. Ve a Configuración > Gráficos > DPI y ajústalo. Diferencia vs nativo: ${finalDPI - nativeDPI > 0 ? '+' : ''}${finalDPI - nativeDPI} puntos para mejor precisión.</p>
            </div>
        `;
    } else {
        tips += `
            <div class="tip-item">
                <h4>DPI Nativo</h4>
                <p>Estás usando el DPI nativo (${nativeDPI}). No necesitas ajustar nada en configuración. Compatibilidad garantizada al 100%.</p>
            </div>
        `;
    }

    // Tip de RAM
    if (data.ram >= 8) {
        tips += `
            <div class="tip-item">
                <h4>Optimización ${data.ram}GB RAM</h4>
                <p>Excelente capacidad. Activa gráficos Ultra y 90 FPS. Puedes grabar partidas sin afectar rendimiento. Limpia caché mensualmente.</p>
            </div>
        `;
    } else if (data.ram >= 6) {
        tips += `
            <div class="tip-item">
                <h4>Optimización ${data.ram}GB RAM</h4>
                <p>Buena capacidad. Usa gráficos Altos y 60 FPS estables. Cierra apps en segundo plano para mejor rendimiento.</p>
            </div>
        `;
    } else {
        tips += `
            <div class="tip-item">
                <h4>Optimización ${data.ram}GB RAM</h4>
                <p>Ajustado. Usa gráficos Medios para 60 FPS constantes. Cierra todas las apps antes de jugar. Limpia caché semanalmente.</p>
            </div>
        `;
    }

    // Tip general
    tips += `
            <div class="tip-item">
                <h4>Adaptación</h4>
                <p>Dale 10-15 partidas para adaptarte completamente. Puedes ajustar ±2-3 puntos según preferencia. Practica en campo de entrenamiento primero.</p>
            </div>
        </div>
    `;

    return tips;
}

// ----- EFECTO PARALLAX -----
function addParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        const hero = document.querySelector('.hero');
        
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// ----- NAVEGACIÓN SUAVE PARA TODOS LOS ENLACES -----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ----- PREVENIR DOBLE SUBMIT -----
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', function() {
        const submitBtn = this.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            setTimeout(() => {
                submitBtn.disabled = false;
            }, 3000);
        }
    });
});

// ----- LOG PARA DEBUGGING (REMOVER EN PRODUCCIÓN) -----
console.log('%c🎮 Nandx Sensibility Loaded', 'color: #c4a57b; font-size: 16px; font-weight: bold;');
console.log('%cVersión: 2.0 | Desarrollado para Free Fire', 'color: #7a7a7a; font-size: 12px;');
