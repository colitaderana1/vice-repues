/* ============================================
    AUTO MOTOR - SCRIPT.JS COMPLETO
   Archivo principal de funcionalidades
   ANTIGUO SCRIPT
   ============================================ */

// Variables globales
let cart = [];
let favorites = [];
let currentCategory = 'motor';

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Script cargado correctamente');
    
    // Cargar carrito y favoritos del localStorage
    loadCartFromStorage();
    loadFavoritesFromStorage();
    updateCartCount();
    updateFavCount();
    
    // Inicializar funcionalidades
    initializeCarousel();
    initializeSearch();
    initializeSmoothScroll();
});

// ============================================
// FUNCIONES DE NAVEGACIÓN
// ============================================
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============================================
// PRODUCTOS - MODAL
// ============================================
function openProducts() {
    const modal = document.getElementById('productModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    loadProducts('motor'); // Cargar productos de motor por defecto
    console.log('✅ Modal de productos abierto');
}

function closeProducts() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    console.log('✅ Modal de productos cerrado');
}

function openCategory(category) {
    currentCategory = category;
    openProducts();
    loadProducts(category);
    
    // Actualizar título del modal
    const categoryNames = {
        'motor y encendido': 'Componentes de Motor',
        'suspension,direccion y frenos': 'Sistema de Suspensión',
        'embrague y transmision': 'Transmisión y Embrague',
        'sellos, empaquetaduras y retenes': 'Sistema Eléctrico',
        'climatizacion y filtros': 'Climatización',
        'Distribución, lubricación y combustible': 'Sistema de Frenos'
    };
    
    document.getElementById('modalTitle').textContent = categoryNames[category] || 'Productos';
}

function loadProducts(category) {
    const productsGrid = document.getElementById('productsGrid');
    const products = allProducts[category] || [];
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; color: #808080; grid-column: 1/-1;">No hay productos en esta categoría</p>';
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                ${product.image !== 'default' 
                    ? `<img src="${product.image}" alt="${product.name}" onerror="this.parentElement.innerHTML='<span style=\\'font-size: 60px;\\'>${product.icon}</span>'">` 
                    : `<span style="font-size: 60px;">${product.icon}</span>`
                }
            </div>
            <button class="fav-btn ${isFavorite(product.id) ? 'active' : ''}" onclick="toggleFavorite('${product.id}', event)">
                ${isFavorite(product.id) ? '❤️' : '🤍'}
            </button>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">S/ ${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">
                    Agregar al Carrito 🛒
                </button>
            </div>
        </div>
    `).join('');
    
    console.log(`✅ Productos cargados: ${products.length} items en categoría ${category}`);
}

// ============================================
// CARRITO DE COMPRAS
// ============================================
function addToCart(productId) {
    // Buscar el producto en todas las categorías
    let product = null;
    for (let category in allProducts) {
        product = allProducts[category].find(p => p.id === productId);
        if (product) break;
    }
    
    if (!product) {
        console.error('Producto no encontrado:', productId);
        return;
    }
    
    // Verificar si ya existe en el carrito
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    saveCartToStorage();
    
    // Animación de feedback
    const btn = event.target;
    btn.textContent = '✅ Agregado';
    btn.style.background = '#10b981';
    setTimeout(() => {
        btn.textContent = 'Agregar al Carrito 🛒';
        btn.style.background = '';
    }, 1000);
    
    console.log('✅ Producto agregado al carrito:', product.name);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToStorage();
    console.log('✅ Producto eliminado del carrito');
}

function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
            saveCartToStorage();
        }
    }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p style="text-align: center; color: #808080; padding: 50px 20px;">
                Tu carrito está vacío<br>
                <span style="font-size: 60px;">🛒</span>
            </p>
        `;
        cartTotal.textContent = 'S/ 0.00';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    ${item.image !== 'default' 
                        ? `<img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;" onerror="this.parentElement.innerHTML='${item.icon}'">` 
                        : item.icon
                    }
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">S/ ${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button onclick="updateCartQuantity('${item.id}', -1)">−</button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.id}', 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart('${item.id}')">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `S/ ${total.toFixed(2)}`;
    }
    
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
    
    // Cerrar favoritos si está abierto
    const favoritesSidebar = document.getElementById('favoritesSidebar');
    favoritesSidebar.classList.remove('active');
}

function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsList = cart.map(item => `- ${item.name} x${item.quantity} = S/ ${(item.price * item.quantity).toFixed(2)}`).join('\n');
    
    const message = `🛒 *NUEVO PEDIDO*\n\n${itemsList}\n\n💰 *TOTAL: S/ ${total.toFixed(2)}*\n\n¿Deseas proceder con esta compra?`;
    
    // Codificar para WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/51912004600?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    console.log('✅ Redirigiendo a WhatsApp para checkout');
}

// ============================================
// FAVORITOS
// ============================================
function toggleFavorite(productId, event) {
    if (event) event.stopPropagation();
    
    const index = favorites.indexOf(productId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(productId);
    }
    
    updateFavorites();
    saveFavoritesToStorage();
    
    // Actualizar botón de favoritos en los productos
    const favBtn = document.querySelector(`[data-product-id="${productId}"] .fav-btn`);
    if (favBtn) {
        favBtn.classList.toggle('active');
        favBtn.textContent = isFavorite(productId) ? '❤️' : '🤍';
    }
}

function isFavorite(productId) {
    return favorites.includes(productId);
}

function updateFavorites() {
    const favoritesItems = document.getElementById('favoritesItems');
    
    if (favorites.length === 0) {
        favoritesItems.innerHTML = `
            <p style="text-align: center; color: #808080; padding: 50px 20px;">
                No tienes favoritos aún<br>
                <span style="font-size: 60px;">💔</span>
            </p>
        `;
    } else {
        const favoriteProducts = getAllProductsArray().filter(p => favorites.includes(p.id));
        
        favoritesItems.innerHTML = favoriteProducts.map(product => `
            <div class="cart-item">
                <div class="cart-item-image">
                    ${product.image !== 'default' 
                        ? `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;" onerror="this.parentElement.innerHTML='${product.icon}'">` 
                        : product.icon
                    }
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">S/ ${product.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button onclick="addToCart('${product.id}')" style="width: auto; padding: 6px 12px;">
                            Agregar 🛒
                        </button>
                        <button class="remove-item" onclick="toggleFavorite('${product.id}')">❌</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    updateFavCount();
}

function updateFavCount() {
    document.getElementById('favCount').textContent = favorites.length;
}

function toggleFavorites() {
    const favoritesSidebar = document.getElementById('favoritesSidebar');
    favoritesSidebar.classList.toggle('active');
    
    // Cerrar carrito si está abierto
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.remove('active');
    
    updateFavorites();
}

// ============================================
// BÚSQUEDA
// ============================================
function toggleSearch() {
    const searchSidebar = document.getElementById('searchSidebar');
    searchSidebar.classList.toggle('active');
    
    if (searchSidebar.classList.contains('active')) {
        document.getElementById('searchInput').focus();
    }
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const searchResults = document.getElementById('searchResults');
    
    if (searchTerm.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    const allProductsArray = getAllProductsArray();
    const results = allProductsArray.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="color: #808080; text-align: center; padding: 20px;">No se encontraron resultados</p>';
    } else {
        searchResults.innerHTML = `
            <h4 style="color: #9d4edd; margin-bottom: 15px;">Resultados (${results.length})</h4>
            ${results.map(product => `
                <div class="cart-item" style="cursor: pointer;" onclick="openCategoryAndProduct('${product.category}', '${product.id}')">
                    <div class="cart-item-image">
                        ${product.image !== 'default' 
                            ? `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;" onerror="this.parentElement.innerHTML='${product.icon}'">` 
                            : product.icon
                        }
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${product.name}</div>
                        <div class="cart-item-price">S/ ${product.price.toFixed(2)}</div>
                    </div>
                </div>
            `).join('')}
        `;
    }
}

function openCategoryAndProduct(category, productId) {
    toggleSearch(); // Cerrar búsqueda
    openCategory(category); // Abrir categoría
    
    // Scroll al producto después de un pequeño delay
    setTimeout(() => {
        const productCard = document.querySelector(`[data-product-id="${productId}"]`);
        if (productCard) {
            productCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            productCard.style.animation = 'pulse 1s ease';
        }
    }, 300);
}

function filterByCategory(category) {
    openCategory(category);
    toggleSearch();
}

// ============================================
// CARRUSEL
// ============================================
function initializeCarousel() {
    // Esta función puede estar vacía si no tienes carrusel en el HTML actual
    // o puedes implementarla si agregas un carrusel más adelante
    console.log('✅ Carrusel inicializado');
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    console.log('✅ Smooth scroll inicializado');
}

// ============================================
// LOCAL STORAGE
// ============================================
function saveCartToStorage() {
    localStorage.setItem('repAutoMotorCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('repAutoMotorCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCart();
    }
}

function saveFavoritesToStorage() {
    localStorage.setItem('repAutoMotorFavorites', JSON.stringify(favorites));
}

function loadFavoritesFromStorage() {
    const saved = localStorage.getItem('repAutoMotorFavorites');
    if (saved) {
        favorites = JSON.parse(saved);
        updateFavorites();
    }
}

// ============================================
// BÚSQUEDA EN TIEMPO REAL
// ============================================
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', searchProducts);
    }
}

// ============================================
// CERRAR MODALES CON ESC
// ============================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProducts();
        
        const cartSidebar = document.getElementById('cartSidebar');
        const favoritesSidebar = document.getElementById('favoritesSidebar');
        const searchSidebar = document.getElementById('searchSidebar');
        
        cartSidebar.classList.remove('active');
        favoritesSidebar.classList.remove('active');
        searchSidebar.classList.remove('active');
    }
});

console.log('✅ Script completamente cargado y funcional');