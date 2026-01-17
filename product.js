/* ============================================
   REP AUTO MOTOR - PRODUCTS.JS
   Base de datos de productos
   
   📸 GUÍA PARA AGREGAR IMÁGENES:
   Reemplaza 'default' con la ruta de tu imagen:
   image: 'images/productos/motor/filtro-aceite.jpg'
   
   Estructura de carpetas recomendada:
   /images/productos/motor/
   /images/productos/suspension/
   /images/productos/transmision/
   /images/productos/electrico/
   /images/productos/climatizacion/
   /images/productos/frenos/
   ============================================ */

const allProducts = {
    motor: [
        {
            id: 'motor-1',
            name: 'Filtro de Aceite Premium',
            description: 'Filtro de aceite de alta eficiencia para motores gasolina y diésel. Máxima protección y durabilidad.',
            price: 45.90,
            image: 'img/productos/motor/filtro-aceite.jpg', // 📸 REEMPLAZAR: 'img/productos/motor/filtro-aceite.jpg'
            icon: '🔧',
            category: 'motor'
        },
        {
            id: 'motor-2',
            name: 'Bujias NGK Iridium',
            description: 'Bujías de iridio de última generación. Mayor rendimiento y ahorro de combustible.',
            price: 89.90,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/motor/bujias-ngk.jpg'
            icon: '⚡',
            category: 'motor'
        },
        {
            id: 'motor-3',
            name: 'Correa de Distribución Gates',
            description: 'Correa de distribución reforzada. Máxima resistencia y sincronización perfecta del motor.',
            price: 185.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/motor/correa-distribucion.jpg'
            icon: '🔗',
            category: 'motor'
        },

        {
            id: 'motor-5',
            name: 'Kit de Embrague Completo',
            description: 'Kit completo de embrague incluye disco, plato y collarín. Instalación profesional.',
            price: 650.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/motor/kit-embrague.jpg'
            icon: '⚙️',
            category: 'motor'
        },
        {
            id: 'motor-6',
            name: 'Filtro de Aire K&N',
            description: 'Filtro de aire de alto rendimiento, reutilizable. Mejora potencia y respuesta del motor.',
            price: 125.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/motor/filtro-aire.jpg'
            icon: '🌪️',
            category: 'motor'
        },
        {
            id: 'motor-7',
            name: 'Termostato Original',
            description: 'Termostato de precisión para control óptimo de temperatura del motor.',
            price: 65.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/motor/termostato.jpg'
            icon: '🌡️',
            category: 'motor'
        },
        {
            id: 'motor-8',
            name: 'Radiador de Aluminio',
            description: 'Radiador de aluminio reforzado. Mayor capacidad de enfriamiento y durabilidad.',
            price: 450.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/motor/radiador.jpg'
            icon: '🔥',
            category: 'motor'
        },
        {
            id: 'motor-10',
            name: 'Sensor de Oxígeno Universal',
            description: 'Sensor de oxígeno de alta precisión. Optimiza consumo y reduce emisiones.',
            price: 180.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/motor/sensor-oxigeno.jpg'
            icon: '📡',
            category: 'motor'
        }
    ],
    
    suspension: [
     
        {
            id: 'susp-3',
            name: 'Brazos de Suspensión',
            description: 'Brazos de suspensión reforzados. Mayor durabilidad y precisión en la dirección.',
            price: 420.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/suspension/brazos.jpg'
            icon: '🔧',
            category: 'suspension'
        },
        {
            id: 'susp-4',
            name: 'Rótulas de Dirección',
            description: 'Kit completo de rótulas. Elimina holguras y mejora la respuesta de dirección.',
            price: 185.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/suspension/rotulas.jpg'
            icon: '⚙️',
            category: 'suspension'
        },
     
        {
            id: 'susp-7',
            name: 'Kit de Suspensión Completo',
            description: 'Kit completo de suspensión incluye amortiguadores, resortes y brazos.',
            price: 1250.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/suspension/kit-completo.jpg'
            icon: '📦',
            category: 'suspension'
        },

        {
            id: 'susp-9',
            name: 'Cazoleta de Amortiguador',
            description: 'Cazoletas de amortiguador con rodamiento. Giro suave y sin ruidos.',
            price: 85.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/suspension/cazoleta.jpg'
            icon: '⭕',
            category: 'suspension'
        },
        
    ],
    
    transmision: [
  
        {
            id: 'trans-2',
            name: 'Cruceta de Cardan',
            description: 'Cruceta de cardan reforzada. Mayor resistencia a la torsión.',
            price: 150.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/transmision/cruceta.jpg'
            icon: '✖️',
            category: 'transmision'
        },
        {
            id: 'trans-3',
            name: 'Homocinética Completa',
            description: 'Homocinética completa con grasas y abrazaderas. Transmisión de potencia óptima.',
            price: 380.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/transmision/homocinetica.jpg'
            icon: '🔗',
            category: 'transmision'
        },
   
        {
            id: 'trans-7',
            name: 'Cable de Embrague',
            description: 'Cable de embrague reforzado. Mayor durabilidad y tacto suave.',
            price: 75.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/transmision/cable-embrague.jpg'
            icon: '〰️',
            category: 'transmision'
        },
        {
            id: 'trans-8',
            name: 'Diferencial Reconstruido',
            description: 'Diferencial reconstruido con piñones nuevos. Tracción perfecta.',
            price: 1450.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/transmision/diferencial.jpg'
            icon: '⚙️',
            category: 'transmision'
        },
        {
            id: 'trans-9',
            name: 'Fuelle de Homocinética',
            description: 'Fuelle de goma de alta resistencia. Protege la homocinética de polvo y agua.',
            price: 45.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/transmision/fuelle.jpg'
            icon: '🎈',
            category: 'transmision'
        },
        {
            id: 'trans-10',
            name: 'Soporte de Motor/Transmisión',
            description: 'Soporte hidráulico de motor. Reduce vibraciones y ruidos.',
            price: 185.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/transmision/soporte.jpg'
            icon: '🔧',
            category: 'transmision'
        }
    ],
    
    electrico: [
       
        {
            id: 'elec-2',
            name: 'Alternador 120A',
            description: 'Alternador de 120 amperios reconstruido. Carga eficiente del sistema eléctrico.',
            price: 450.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/electrico/alternador.jpg'
            icon: '⚡',
            category: 'electrico'
        },
        {
            id: 'elec-3',
            name: 'Motor de Arranque',
            description: 'Motor de arranque reforzado. Arranques rápidos y confiables.',
            price: 380.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/electrico/motor-arranque.jpg'
            icon: '🔌',
            category: 'electrico'
        },
        {
            id: 'elec-4',
            name: 'Bobina de Encendido',
            description: 'Bobina de encendido de alto voltaje. Chispa potente y estable.',
            price: 145.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/electrico/bobina.jpg'
            icon: '⚡',
            category: 'electrico'
        },
        {
            id: 'elec-5',
            name: 'Kit de Cables de Bujía',
            description: 'Cables de bujía de silicona. Máxima conducción y resistencia al calor.',
            price: 95.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/electrico/cables-bujia.jpg'
            icon: '🔌',
            category: 'electrico'
        },
        {
            id: 'elec-6',
            name: 'Fusibles y Relés',
            description: 'Kit completo de fusibles y relés. Protección total del sistema eléctrico.',
            price: 55.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/electrico/fusibles.jpg'
            icon: '🔐',
            category: 'electrico'
        },
        {
            id: 'elec-7',
            name: 'Switch de Encendido',
            description: 'Switch de encendido con llaves. Seguridad y arranque confiable.',
            price: 125.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/electrico/switch.jpg'
            icon: '🔑',
            category: 'electrico'
        },
        {
            id: 'elec-9',
            name: 'Sensor de Velocidad',
            description: 'Sensor de velocidad electrónico. Lectura precisa para tacómetro y ECU.',
            price: 95.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/electrico/sensor-velocidad.jpg'
            icon: '📊',
            category: 'electrico'
        },
        
    ],
    
    climatizacion: [
    
        {
            id: 'clima-2',
            name: 'Condensador A/C',
            description: 'Condensador de aluminio. Disipación óptima de calor.',
            price: 320.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/climatizacion/condensador.jpg'
            icon: '🌡️',
            category: 'climatizacion'
        },
        {
            id: 'clima-8',
            name: 'Switch de Presión A/C',
            description: 'Switch de presión para protección del compresor.',
            price: 65.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/climatizacion/switch-presion.jpg'
            icon: '🔘',
            category: 'climatizacion'
        },
        {
            id: 'clima-9',
            name: 'Mangueras de A/C Kit',
            description: 'Kit completo de mangueras reforzadas. Sin fugas garantizado.',
            price: 145.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/climatizacion/mangueras.jpg'
            icon: '〰️',
            category: 'climatizacion'
        },
        {
            id: 'clima-10',
            name: 'Válvula de Expansión',
            description: 'Válvula de expansión termostática. Control preciso de refrigerante.',
            price: 125.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/climatizacion/valvula-expansion.jpg'
            icon: '🎛️',
            category: 'climatizacion'
        }
    ],
    
    frenos: [

        {
            id: 'frenos-2',
            name: 'Discos de Freno Ventilados',
            description: 'Par de discos ventilados. Mayor disipación de calor y frenado potente.',
            price: 280.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/frenos/discos.jpg'
            icon: '⭕',
            category: 'frenos'
        },
    
        {
            id: 'frenos-8',
            name: 'Sensor ABS',
            description: 'Sensor de velocidad para sistema ABS. Antibloqueo preciso.',
            price: 95.00,
            image: 'default', // 📸 REEMPLAZAR: 'images/productos/frenos/sensor-abs.jpg'
            icon: '📡',
            category: 'frenos'
        },

    ]
};

// Obtener todos los productos en un solo array
function getAllProductsArray() {
    let products = [];
    for (let category in allProducts) {
        products = products.concat(allProducts[category]);
    }
    return products;
}