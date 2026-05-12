// Product Database
const products = [
    {
        id: 1,
        name: "Premium Wool Blazer",
        category: "men",
        price: 45000,
        description: "Sophisticated wool blazer with tailored fit",
        image: "https://images.unsplash.com/photo-1552062407-98eeb64c6a62?w=400&h=500&fit=crop"
    },
    {
        id: 2,
        name: "Elegant Evening Dress",
        category: "women",
        price: 52000,
        description: "Stunning floor-length evening gown",
        image: "https://images.unsplash.com/photo-1595777707802-41d335b7f82e?w=400&h=500&fit=crop"
    },
    {
        id: 3,
        name: "Classic Leather Belt",
        category: "accessories",
        price: 15000,
        description: "Premium leather belt with gold buckle",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop"
    },
    {
        id: 4,
        name: "Designer Casual Shirt",
        category: "men",
        price: 28000,
        description: "Comfortable cotton casual shirt",
        image: "https://images.unsplash.com/photo-1596362051321-00d63ff5e5de?w=400&h=500&fit=crop"
    },
    {
        id: 5,
        name: "Luxury Handbag",
        category: "women",
        price: 85000,
        description: "Exquisite designer handbag in leather",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop"
    },
    {
        id: 6,
        name: "Silk Scarf",
        category: "accessories",
        price: 12000,
        description: "Premium silk scarf with intricate patterns",
        image: "https://images.unsplash.com/photo-1566579008607-4fc89d67d625?w=400&h=500&fit=crop"
    },
    {
        id: 7,
        name: "Modern Blazer",
        category: "women",
        price: 42000,
        description: "Contemporary blazer with modern silhouette",
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop"
    },
    {
        id: 8,
        name: "Premium Jeans",
        category: "men",
        price: 35000,
        description: "High-quality denim with perfect fit",
        image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=500&fit=crop"
    },
    {
        id: 9,
        name: "Designer Sunglasses",
        category: "accessories",
        price: 25000,
        description: "Premium UV-protective designer sunglasses",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop"
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentSortBy = 'featured';
let selectedFilters = {
    categories: [],
    maxPrice: 500000
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    updateCartUI();
    setupEventListeners();
});

function setupEventListeners() {
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCart();
        });
    }
}

// Featured Products on Home
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;

    const featured = products.slice(0, 6);
    renderProducts(featured, featuredContainer);
}

// Render Products
function renderProducts(productsToRender, container) {
    container.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22500%22%3E%3Crect fill=%22%232a2a2a%22 width=%22400%22 height=%22500%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22%23888%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${product.name}%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">₦${product.price.toLocaleString()}</p>
                <div class="product-actions">
                    <button class="quick-view-btn" onclick="openProductModal(${product.id})">Quick View</button>
                    <button class="add-to-cart-mini" onclick="addToCartDirect(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter and Sort on Shop Page
function filterProducts() {
    const checkboxes = document.querySelectorAll('.filter-options input[type="checkbox"]');
    const selectedCategories = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    const priceRange = document.getElementById('priceRange');
    const maxPrice = parseInt(priceRange?.value) || 500000;

    selectedFilters.categories = selectedCategories.length ? selectedCategories : Object.keys(products.reduce((acc, p) => ({ ...acc, [p.category]: true }), {}));
    selectedFilters.maxPrice = maxPrice;

    updatePriceDisplay(maxPrice);
    applyFiltersAndSort();
}

function resetFilters() {
    document.querySelectorAll('.filter-options input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('priceRange').value = 500000;
    selectedFilters = { categories: [], maxPrice: 500000 };
    updatePriceDisplay(500000);
    applyFiltersAndSort();
}

function updatePriceDisplay(price) {
    const display = document.getElementById('priceDisplay');
    if (display) {
        display.textContent = `₦0 - ₦${price.toLocaleString()}`;
    }
}

function sortProducts(sortBy) {
    currentSortBy = sortBy;
    applyFiltersAndSort();
}

function applyFiltersAndSort() {
    let filtered = products.filter(p => {
        const categoryMatch = selectedFilters.categories.length === 0 || selectedFilters.categories.includes(p.category);
        const priceMatch = p.price <= selectedFilters.maxPrice;
        return categoryMatch && priceMatch;
    });

    // Sort
    switch (currentSortBy) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filtered.reverse();
            break;
        default:
            // Featured remains as is
    }

    const container = document.getElementById('productsGrid');
    if (container) {
        renderProducts(filtered, container);
    }
}

// Product Modal
let currentProductId = null;

function openProductModal(productId) {
    currentProductId = productId;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = `₦${product.price.toLocaleString()}`;

    const modal = document.getElementById('productModal');
    modal.classList.add('open');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('open');
    currentProductId = null;
}

function addProductToCart() {
    if (!currentProductId) return;

    const quantity = parseInt(document.getElementById('quantityInput').value) || 1;
    const size = document.getElementById('sizeSelect').value;

    addToCartDirect(currentProductId, quantity, size);
    closeProductModal();
}

// Cart Functions
function addToCartDirect(productId, quantity = 1, size = 'M') {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cartItem = {
        id: productId,
        name: product.name,
        price: product.price,
        quantity: quantity,
        size: size,
        image: product.image
    };

    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push(cartItem);
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22%3E%3Crect fill=%22%231a1a1a%22 width=%2280%22 height=%2280%22/%3E%3C/svg%3E'">
                    </div>
                    <div class="cart-item-details">
                        <p class="cart-item-name">${item.name}</p>
                        <p class="cart-item-price">₦${item.price.toLocaleString()}</p>
                        <p class="cart-item-qty">Size: ${item.size} | Qty: ${item.quantity}</p>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id}, '${item.size}')">✕</button>
                </div>
            `).join('');
        }
    }

    if (cartTotal) {
        cartTotal.textContent = `₦${totalPrice.toLocaleString()}`;
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');

    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('open');
}

function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemSummary = cart.map(item => `${item.name} (${item.quantity}x)`).join('\n');

    alert(`Thank you for your order!\n\nItems:\n${itemSummary}\n\nTotal: ₦${total.toLocaleString()}\n\nWe will contact you soon with shipping details.`);

    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Newsletter
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const input = e.target.querySelector('input');
    const email = input.value;

    alert(`Thank you for subscribing with ${email}!\nYou'll receive exclusive offers soon.`);
    input.value = '';
}

// Contact Form
function handleContactSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const message = document.getElementById('formMessage');
    message.textContent = `Thank you for your message, ${data.name}! We'll get back to you soon.`;
    message.classList.add('show');

    e.target.reset();

    setTimeout(() => {
        message.classList.remove('show');
    }, 4000);
}

// Notifications
function showNotification(text) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d4af37;
        color: #0f0f0f;
        padding: 1rem 1.5rem;
        border-radius: 3px;
        font-weight: 600;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = text;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Load all products on shop page
if (document.getElementById('productsGrid')) {
    applyFiltersAndSort();
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
        if (document.getElementById('cartSidebar')?.classList.contains('open')) {
            toggleCart();
        }
    }
});

// Smooth animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.product-card, .why-item, .value-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
});
