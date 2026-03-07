// Fallback Mock Data for Products (If Supabase is not configured)
let products = [
    {
        id: 1,
        title: "Sac à Main Signature (Femme)",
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
        title: "Montre Or & Noir (Homme)",
        price: 210000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    },
    {
        id: 4,
        title: "Lunettes de Soleil Vintage (Unisexe)",
        price: 45000,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    },
    {
        id: 5,
        title: "Collier Perles & Or (Femme)",
        price: 120000,
        image: "assets/images/collier_perles.png",
        category: "Bijoux"
    },
    {
        id: 6,
        title: "Ceinture Cuir Noir (Homme)",
        price: 35000,
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    },
    {
        id: 7,
        title: "Bague Diamant Solitaire (Femme)",
        price: 450000,
        image: "assets/images/bague_diamant.png",
        category: "Bijoux"
    },
    {
        id: 8,
        title: "Pochette de Cérémonie (Femme)",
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
        title: "Chapeau Fedora Feutre (Homme)",
        price: 55000,
        image: "assets/images/chapeau_fedora.png",
        category: "Accessoires"
    },
    {
        id: 11,
        title: "Costume Sur Mesure Bleu Nuit (Homme)",
        price: 250000,
        image: "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=1000&auto=format&fit=crop",
        category: "Vêtements"
    },
    {
        id: 12,
        title: "Chemise en Soie Blanche (Homme)",
        price: 60000,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop",
        category: "Vêtements"
    },
    {
        id: 13,
        title: "Manteau Long en Laine (Femme)",
        price: 180000,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
        category: "Vêtements"
    },
    {
        id: 14,
        title: "Sac à Dos Cuir Vintage (Homme)",
        price: 110000,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop",
        category: "Sacs"
    },
    {
        id: 15,
        title: "Porte-documents Exécutif (Homme)",
        price: 135000,
        image: "https://images.unsplash.com/photo-1554342872-034a06541bad?q=80&w=1000&auto=format&fit=crop",
        category: "Sacs"
    },
    {
        id: 16,
        title: "Bracelet Jonc en Argent (Homme)",
        price: 45000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop",
        category: "Bijoux"
    },
    {
        id: 17,
        title: "Chevalière Onyx Noir (Homme)",
        price: 80000,
        image: "assets/images/chevaliere_onyx.png",
        category: "Bijoux"
    },
    {
        id: 18,
        title: "Foulard en Soie Imprimée (Femme)",
        price: 35000,
        image: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    },
    {
        id: 19,
        title: "Parure Diamants & Saphir (Femme)",
        price: 850000,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop",
        category: "Bijoux"
    },
    {
        id: 20,
        title: "Cravate en Soie (Homme)",
        price: 25000,
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop",
        category: "Accessoires"
    }
];

// Cart & Wishlist State
let cart = [];
let wishlist = [];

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

// Pro Features Elements
const searchBtn = document.getElementById('search-btn');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

const wishlistBtn = document.getElementById('wishlist-btn');
const wishlistCountBadge = document.getElementById('wishlist-count-badge');
const dashboardOverlay = document.getElementById('dashboard-overlay');
const dashboardModal = document.getElementById('dashboard-modal');
const closeDashboard = document.getElementById('close-dashboard');
const dashboardTabs = document.querySelectorAll('.dashboard-tab:not(.logout-btn)');
const dashboardContents = document.querySelectorAll('.dashboard-content');
const wishlistGrid = document.getElementById('wishlist-grid');

const productOverlay = document.getElementById('product-overlay');
const productModal = document.getElementById('product-modal');
const closeProduct = document.getElementById('close-product');
const productModalContent = document.getElementById('product-modal-content');

// Shop Filters
const categoryFilters = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sort-select');
let currentCategory = 'all';
let currentSort = 'default';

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

    loadCart();
    loadWishlist();
    renderProducts();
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
    let productsToDisplay = isHomePage ? products.slice(0, 4) : products;

    // Apply Shop Filters if on shop page
    if (!isHomePage) {
        if (currentCategory !== 'all') {
            productsToDisplay = productsToDisplay.filter(p => p.category === currentCategory);
        }

        if (currentSort === 'price-asc') {
            productsToDisplay.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'price-desc') {
            productsToDisplay.sort((a, b) => b.price - a.price);
        } else if (currentSort === 'name-asc') {
            productsToDisplay.sort((a, b) => a.title.localeCompare(b.title));
        }
    }

    productsToDisplay.forEach(product => {
        const isInWishlist = wishlist.includes(product.id);
        const card = document.createElement('div');
        card.className = 'product-card reveal';
        card.innerHTML = `
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.title}" class="product-img" onclick="openProductQuickView(${product.id})" style="cursor:pointer;">
                <button class="wishlist-btn-card ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(event, ${product.id})" aria-label="Ajouter aux favoris">
                    <ion-icon name="${isInWishlist ? 'heart' : 'heart-outline'}"></ion-icon>
                </button>
                <div class="product-overlay">
                    <button class="add-to-cart-btn" onclick="addToCart(event, ${product.id})">
                        <ion-icon name="bag-add-outline"></ion-icon> Ajouter au panier
                    </button>
                </div>
            </div>
            <div class="product-info" onclick="openProductQuickView(${product.id})" style="cursor:pointer;">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// ==========================================
// PRO FEATURES LOGIC
// ==========================================

// --- Shop Filters & Sort ---
if (categoryFilters.length > 0) {
    categoryFilters.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryFilters.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-filter');
            renderProducts();
            handleScrollAnimations();
        });
    });
}

if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
        handleScrollAnimations();
    });
}

// --- Search Modal ---
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });
}
if (closeSearch) {
    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });
}
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.trim() === '') {
            searchResults.innerHTML = '';
            return;
        }
        const filtered = products.filter(p =>
            p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
        );

        searchResults.innerHTML = '';
        if (filtered.length === 0) {
            searchResults.innerHTML = '<p style="color:var(--text-light); text-align:center; width:100%;">Aucun résultat trouvé.</p>';
            return;
        }

        filtered.forEach(p => {
            const div = document.createElement('div');
            div.className = 'product-card';
            div.style.cursor = 'pointer';
            div.innerHTML = `
                <div class="product-img-container" style="height:200px;">
                    <img src="${p.image}" alt="${p.title}" class="product-img">
                </div>
                <div class="product-info" style="padding:10px;">
                    <h3 class="product-title" style="font-size:0.8rem;">${p.title}</h3>
                    <p class="product-price" style="font-size:0.9rem;">${formatPrice(p.price)}</p>
                </div>
            `;
            div.onclick = () => {
                searchOverlay.classList.remove('active');
                openProductQuickView(p.id);
            };
            searchResults.appendChild(div);
        });
    });
}

// --- Product Quick View Modal ---
window.openProductQuickView = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    productModalContent.innerHTML = `
        <div class="product-modal-left">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-modal-right">
            <span class="product-modal-category">${product.category}</span>
            <h2 class="product-modal-title">${product.title}</h2>
            <p class="product-modal-price">${formatPrice(product.price)}</p>
            <p class="product-modal-desc">Découvrez notre ${product.title.toLowerCase()}, une pièce d'exception confectionnée avec les meilleurs matériaux pour vous assurer une élégance intemporelle. Idéal pour toutes les occasions.</p>
            <button class="btn-primary" onclick="addToCart(event, ${product.id}); document.getElementById('close-product').click();">
                Ajouter au panier
            </button>
            <button class="btn-outline" style="margin-top:15px; width:100%; border-color:var(--border-color); color:var(--text-color);" onclick="toggleWishlist(event, ${product.id})">
                <ion-icon name="${wishlist.includes(product.id) ? 'heart' : 'heart-outline'}" style="color:${wishlist.includes(product.id) ? '#ff4d4d' : 'inherit'}; vertical-align:middle;"></ion-icon> 
                ${wishlist.includes(product.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            </button>
        </div>
    `;
    productOverlay.classList.add('active');
    productModal.classList.add('active');
};
if (closeProduct) {
    const closeProductModal = () => {
        productOverlay.classList.remove('active');
        productModal.classList.remove('active');
    };
    closeProduct.addEventListener('click', closeProductModal);
    productOverlay.addEventListener('click', closeProductModal);
}

// --- Wishlist & Dashboard ---
function loadWishlist() {
    const saved = localStorage.getItem('miezan_wishlist');
    if (saved) {
        wishlist = JSON.parse(saved);
        updateWishlistUI();
    }
}

function saveWishlist() {
    localStorage.setItem('miezan_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
}

window.toggleWishlist = (e, productId) => {
    if (e) e.stopPropagation(); // Empêcher d'ouvrir la modale du produit
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    saveWishlist();
    renderProducts(); // Update icons on grid
};

function updateWishlistUI() {
    if (wishlistCountBadge) {
        wishlistCountBadge.textContent = wishlist.length;
    }

    if (wishlistGrid) {
        wishlistGrid.innerHTML = '';
        if (wishlist.length === 0) {
            wishlistGrid.innerHTML = '<p class="text-light" style="grid-column:1/-1;">Votre wishlist est vide.</p>';
        } else {
            const wishlistProducts = products.filter(p => wishlist.includes(p.id));
            wishlistProducts.forEach(product => {
                const div = document.createElement('div');
                div.className = 'product-card';
                div.innerHTML = `
                    <div class="product-img-container" onclick="openProductQuickView(${product.id})" style="cursor:pointer; height:200px;">
                        <img src="${product.image}" alt="${product.title}" class="product-img">
                        <button class="wishlist-btn-card active" onclick="toggleWishlist(event, ${product.id})">
                            <ion-icon name="heart"></ion-icon>
                        </button>
                    </div>
                    <div class="product-info" style="padding:10px;">
                        <h3 class="product-title" style="font-size:0.8rem;">${product.title}</h3>
                        <p class="product-price" style="font-size:0.9rem;">${formatPrice(product.price)}</p>
                    </div>
                `;
                wishlistGrid.appendChild(div);
            });
        }
    }

    // Update Quick View btn if open
    const quickViewBtn = document.querySelector('.product-modal-right .btn-outline');
    if (quickViewBtn && productModal.classList.contains('active')) {
        // Simple trick : just re-render grid logic for icons, but here we don't have direct productId easily without parsing HTML or keeping state. 
        // It's easier to let the user close and re-open or let it be for now.
    }
}

if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
        // Open dashboard directly on wishlist tab
        dashboardTabs.forEach(t => t.classList.remove('active'));
        dashboardContents.forEach(c => c.classList.remove('active'));

        document.querySelector('[data-tab="tab-wishlist"]').classList.add('active');
        document.getElementById('tab-wishlist').classList.add('active');

        dashboardOverlay.classList.add('active');
        dashboardModal.classList.add('active');
    });
}

// Fake Login flow logic to open Dashboard instead of Login modal
// Si l'utilisateur clique sur "person-outline", si on veut simuler qu'il est connecté, on ouvre le dashboard.
let isLoggedIn = true; // Pour la démo, on simule que l'utilisateur est connecté.
if (loginBtn) {
    // Override previous listener
    loginBtn.onclick = null;
    const oldLoginBtn = loginBtn.cloneNode(true);
    loginBtn.parentNode.replaceChild(oldLoginBtn, loginBtn);

    oldLoginBtn.addEventListener('click', () => {
        if (isLoggedIn) {
            dashboardOverlay.classList.add('active');
            dashboardModal.classList.add('active');
        } else {
            loginOverlay.classList.add('active');
            loginModal.classList.add('active');
        }
    });
}

if (closeDashboard) {
    const closeDashboardModal = () => {
        dashboardOverlay.classList.remove('active');
        dashboardModal.classList.remove('active');
    };
    closeDashboard.addEventListener('click', closeDashboardModal);
    dashboardOverlay.addEventListener('click', closeDashboardModal);
}

if (dashboardTabs) {
    dashboardTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            dashboardTabs.forEach(t => t.classList.remove('active'));
            dashboardContents.forEach(c => c.classList.remove('active'));

            e.target.classList.add('active');
            document.getElementById(e.target.getAttribute('data-tab')).classList.add('active');
        });
    });
}

const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        isLoggedIn = false;
        dashboardOverlay.classList.remove('active');
        dashboardModal.classList.remove('active');
        alert("Vous êtes déconnecté.");
    });
}

// Add Item to Cart
window.addToCart = (e, productId) => {
    if (e) e.stopPropagation(); // Avoid triggering openProductQuickView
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
