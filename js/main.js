// Fallback Mock Data for Products (If Supabase is not configured)
let products = [
    {
        id: 1,
        title: "Sac à Main Signature",
        price: 150000,
        image: "assets/images/sac_a_main.png",
        category: "Sacs"
    },
    {
        id: 2,
        title: "Robe de Soirée Émeraude",
        price: 85000,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop",
        category: "Vêtements"
    },
    {
        id: 3,
        title: "Montre Or & Noir",
        price: 210000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    },
    {
        id: 4,
        title: "Lunettes de Soleil Vintage",
        price: 45000,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    },
    {
        id: 5,
        title: "Collier Perles & Or",
        price: 120000,
        image: "assets/images/collier_perles.png",
        category: "Bijoux"
    },
    {
        id: 6,
        title: "Ceinture Cuir Noir",
        price: 35000,
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    },
    {
        id: 7,
        title: "Bague Diamant Solitaire",
        price: 450000,
        image: "assets/images/bague_diamant.png",
        category: "Bijoux"
    },
    {
        id: 8,
        title: "Pochette de Cérémonie",
        price: 65000,
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1000&auto=format&fit=crop",
        category: "Sacs"
    },
    {
        id: 9,
        title: "Boucles d'oreilles Or",
        price: 95000,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop",
        category: "Bijoux"
    },
    {
        id: 10,
        title: "Chapeau Fedora Feutre",
        price: 55000,
        image: "assets/images/chapeau_fedora.png",
        category: "Accessoires"
    }
];

// Cart State
let cart = [];

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');
const cartBtn = document.getElementById('cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const productGrid = document.getElementById('product-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCountElements = document.querySelectorAll('.cart-count');

// Login Elements
const loginBtn = document.getElementById('login-btn');
const loginOverlay = document.getElementById('login-overlay');
const loginModal = document.getElementById('login-modal');
const closeLoginBtn = document.getElementById('close-login');

// Checkout Elements
const checkoutBtn = document.querySelector('.checkout-btn');
const checkoutOverlay = document.getElementById('checkout-overlay');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    // Attempt to load from Supabase
    const dbProducts = typeof fetchProductsFromDatabase === 'function' ? await fetchProductsFromDatabase() : null;

    if (dbProducts && dbProducts.length > 0) {
        products = dbProducts;
        console.log("Produits chargés depuis Supabase.");
    } else {
        console.log("Utilisation des produits de démonstration.");
    }

    renderProducts();
    loadCart();
    handleScrollAnimations();
});

// ==========================================
// NAVBAR & MENU LOGIC
// ==========================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    handleScrollAnimations();
});

hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});

// Close menu when clicking a link
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// ==========================================
// CART LOGIC
// ==========================================
cartBtn.addEventListener('click', () => {
    cartOverlay.classList.add('active');
    cartSidebar.classList.add('active');
});

const closeCartSidebar = () => {
    cartOverlay.classList.remove('active');
    cartSidebar.classList.remove('active');
};

closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);

// ==========================================
// LOGIN LOGIC
// ==========================================
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        loginOverlay.classList.add('active');
        loginModal.classList.add('active');
    });
}

const closeLoginModal = () => {
    loginOverlay.classList.remove('active');
    loginModal.classList.remove('active');
};

if (closeLoginBtn) {
    closeLoginBtn.addEventListener('click', closeLoginModal);
}
if (loginOverlay) {
    loginOverlay.addEventListener('click', closeLoginModal);
}

// ==========================================
// CHECKOUT LOGIC
// ==========================================
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Votre panier est vide. Veuillez y ajouter des articles avant de commander.");
            return;
        }
        closeCartSidebar();
        checkoutOverlay.classList.add('active');
        checkoutModal.classList.add('active');
    });
}

const closeCheckoutModal = () => {
    checkoutOverlay.classList.remove('active');
    checkoutModal.classList.remove('active');
};

if (closeCheckoutBtn) {
    closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
}
if (checkoutOverlay) {
    checkoutOverlay.addEventListener('click', closeCheckoutModal);
}

if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Merci pour votre commande ! Notre équipe MIEZAN vous contactera très bientôt pour la livraison.");
        cart = [];
        saveCart();
        updateCartUI();
        closeCheckoutModal();
        checkoutForm.reset();
    });
}

// Auth Tabs Toggle
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const contentLogin = document.getElementById('content-login');
const contentRegister = document.getElementById('content-register');

if (tabLogin && tabRegister) {
    tabLogin.addEventListener('click', () => {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        contentLogin.classList.add('active');
        contentRegister.classList.remove('active');
    });

    tabRegister.addEventListener('click', () => {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        contentRegister.classList.add('active');
        contentLogin.classList.remove('active');
    });
}

// Render Products to Grid
function renderProducts() {
    if (!productGrid) return;

    productGrid.innerHTML = '';

    // Si on est sur l'accueil, on ne montre que les 4 premiers produits
    // Si on est sur la page catalogue (shop.html), on montre tout
    const isHomePage = document.getElementById('accueil') !== null;
    const productsToDisplay = isHomePage ? products.slice(0, 4) : products;

    productsToDisplay.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card reveal';
        card.innerHTML = `
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.title}" class="product-img">
                <div class="product-overlay">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <ion-icon name="bag-add-outline"></ion-icon> Ajouter au panier
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Add Item to Cart
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();

    // Open sidebar to show feedback
    cartOverlay.classList.add('active');
    cartSidebar.classList.add('active');
};

// Remove Item from Cart
window.removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
};

// Update Cart Display
function updateCartUI() {
    // Update Counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalItems);

    // Update Items List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Votre panier est vide.</p>';
        cartTotalPrice.textContent = '0 FCFA';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.title} (x${item.quantity})</h4>
                <p class="cart-item-price">${formatPrice(item.price * item.quantity)}</p>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <ion-icon name="trash-outline"></ion-icon>
            </button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalPrice.textContent = formatPrice(total);
}

// Save & Load from LocalStorage
function saveCart() {
    localStorage.setItem('miezan_cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('miezan_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

// ==========================================
// UTILS & ANIMATIONS
// ==========================================
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA";
}

function handleScrollAnimations() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}
