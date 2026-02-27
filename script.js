// Sample JSON Data (Products)
const productsData = [
    { id: 1, name: "Sony WH-1000XM5 Wireless Headphones", price: 348, category: "Electronics", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "Apple Watch Series 8", price: 399, category: "Electronics", image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "Nike Air Max 270", price: 150, category: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 4, name: "Bellroy Leather Wallet", price: 85, category: "Accessories", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Logitech G Pro X Superlight", price: 149, category: "Electronics", image: "https://images.unsplash.com/photo-1614755192999-b8ecede15458?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TG9naXRlY2glMjBHJTIwUHJvJTIwWCUyMFN1cGVybGlnaHR8ZW58MHx8MHx8fDA%3D" },
    { id: 6, name: "Premium Basic T-Shirt", price: 25, category: "Clothing", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600" },
    { id: 7, name: "Ray-Ban Classic Aviator", price: 160, category: "Accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600" },
    { id: 8, name: "Adidas Ultraboost 22", price: 190, category: "Footwear", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 9, name: "Herschel Supply Co. Backpack", price: 75, category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600" },
    { id: 10, name: "Levi's Trucker Denim Jacket", price: 120, category: "Clothing", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=600" },
    { id: 11, name: "Yeti Rambler Tumbler", price: 35, category: "Accessories", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=600" },
    { id: 12, name: "Oculus Quest 2 VR Headset", price: 299, category: "Electronics", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=600" }
];

// App State
let products = [...productsData];
let filteredProducts = [...productsData];
let cart = JSON.parse(localStorage.getItem('luxeshop_cart')) || [];

// DOM Elements
const elements = {
    grid: document.getElementById('productGrid'),
    count: document.getElementById('productCount'),
    searchInput: document.getElementById('searchInput'),
    categoryFilters: document.getElementById('categoryFilters'),
    priceRange: document.getElementById('priceRange'),
    priceDisplay: document.getElementById('priceDisplay'),
    priceMaxLabel: document.getElementById('priceMaxLabel'),
    sortSelect: document.getElementById('sortSelect'),
    emptyState: document.getElementById('emptyState'),
    resetBtn: document.getElementById('resetFilters'),

    // Cart Modal Elements
    cartBtn: document.getElementById('cartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartModal: document.getElementById('cartModal'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartContainer: document.getElementById('cartItemsContainer'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartCount: document.getElementById('cartCount')
};

// Initialize App
function init() {
    setupCategories();
    setupPriceRange();
    setupEventListeners();
    updateCartUI();
    renderProducts();
}

// Generate Categories Dynamically
function setupCategories() {
    const categories = ["All Categories", ...new Set(products.map(p => p.category))];

    elements.categoryFilters.innerHTML = categories.map((cat, index) => {
        const value = index === 0 ? 'All' : cat;
        return `
            <label class="flex items-center space-x-3 cursor-pointer group p-2 rounded-lg hover:bg-slate-50 transition-colors">
                <div class="relative flex items-center justify-center">
                    <input type="radio" name="category" value="${value}" class="peer w-5 h-5 appearance-none border-2 border-slate-300 rounded-full cursor-pointer checked:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2 transition-all duration-200" ${index === 0 ? 'checked' : ''}>
                    <div class="absolute w-2.5 h-2.5 rounded-full bg-indigo-600 opacity-0 peer-checked:opacity-100 transition-opacity duration-200 pointer-events-none"></div>
                </div>
                <span class="text-sm font-medium text-slate-600 group-hover:text-slate-900 group-has-[input:checked]:text-indigo-700 transition-colors">${cat}</span>
            </label>
        `;
    }).join('');
}

// Setup Max Price for Range Slider dynamically
function setupPriceRange() {
    const maxPrice = Math.max(...products.map(p => p.price));
    const roundedMax = Math.ceil(maxPrice / 50) * 50; // Round to nearest 50
    elements.priceRange.max = roundedMax;
    elements.priceRange.value = roundedMax;
    elements.priceMaxLabel.textContent = `$${roundedMax}`;
    elements.priceDisplay.textContent = `$0 - $${roundedMax}`;
}

// Render Products Grid
function renderProducts() {
    elements.grid.innerHTML = '';

    // Animate count change
    animateValue(elements.count, parseInt(elements.count.textContent), filteredProducts.length, 300);

    if (filteredProducts.length === 0) {
        elements.grid.classList.add('hidden');
        elements.emptyState.classList.remove('hidden');
        elements.emptyState.classList.add('flex');
    } else {
        elements.grid.classList.remove('hidden');
        elements.emptyState.classList.add('hidden');
        elements.emptyState.classList.remove('flex');

        elements.grid.innerHTML = filteredProducts.map((product, index) => `
            <div class="bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 border border-slate-200/60 transition-all duration-300 group flex flex-col h-full opacity-0 translate-y-4" style="animation: fadeUp 0.4s ease forwards; animation-delay: ${index * 0.05}s">
                <div class="relative overflow-hidden aspect-w-4 aspect-h-3 bg-slate-100 h-56">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" class="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-in-out">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <!-- Top Labels -->
                    <div class="absolute top-4 left-4 z-10">
                        <span class="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-800 shadow-sm border border-slate-100/50">
                            ${product.category}
                        </span>
                    </div>
                    
                    <!-- Quick Add button overlay -->
                    <div class="absolute bottom-4 inset-x-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 z-10 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]">
                        <button onclick="addToCart(${product.id})" class="w-full bg-white/95 backdrop-blur-md text-indigo-600 hover:bg-indigo-600 hover:text-white px-4 py-3 rounded-xl text-sm font-bold shadow-lg transition-colors duration-300 flex items-center justify-center gap-2">
                            <i class="fa-solid fa-cart-plus"></i> Quick Add
                        </button>
                    </div>
                </div>
                
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 class="text-lg font-bold text-slate-900 leading-tight mb-1.5 line-clamp-2">${product.name}</h3>
                        <p class="text-sm text-slate-500 mb-4 line-clamp-1">Premium quality product</p>
                    </div>
                    <div class="flex items-center justify-between mt-auto">
                        <p class="text-2xl font-black text-slate-900 tracking-tight">$${product.price.toFixed(2)}</p>
                        <button onclick="addToCart(${product.id})" class="h-10 w-10 bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-full flex items-center justify-center transition-colors lg:hidden focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                            <i class="fa-solid fa-plus font-bold"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Keyframes for card animations
document.head.insertAdjacentHTML('beforeend', `
<style>
@keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>
`);

// Count Animation
function animateValue(obj, start, end, duration) {
    if (isNaN(start)) start = 0;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Filtering & Sorting Function
function runFilters() {
    const searchTerm = elements.searchInput.value.toLowerCase().trim();
    const checkedRadio = elements.categoryFilters.querySelector('input[name="category"]:checked');
    const selectedCategory = checkedRadio ? checkedRadio.value : 'All';
    const currentMaxPrice = parseInt(elements.priceRange.value) || Infinity;
    const sortValue = elements.sortSelect.value;

    filteredProducts = products.filter(product => {
        const matchSearch = product.name.toLowerCase().includes(searchTerm) || product.category.toLowerCase().includes(searchTerm);
        const matchCat = selectedCategory === 'All' || product.category === selectedCategory;
        const matchPrice = product.price <= currentMaxPrice;
        return matchSearch && matchCat && matchPrice;
    });

    if (sortValue === 'lowToHigh') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'highToLow') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else {
        // default by ID
        filteredProducts.sort((a, b) => a.id - b.id);
    }

    renderProducts();
}

// Cart System - Core
window.addToCart = function (id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    showToast(`Added <b>${product.name}</b> to cart`);

    // Add ping/bounce animation to cart icon wrapper
    elements.cartCount.classList.remove('animate-bounce');
    void elements.cartCount.offsetWidth; // trigger reflow
    elements.cartCount.classList.add('animate-bounce');
    setTimeout(() => {
        elements.cartCount.classList.remove('animate-bounce');
    }, 1000);
}

window.updateQty = function (id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
    }
}

window.removeFromCart = function (id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

function saveCart() {
    localStorage.setItem('luxeshop_cart', JSON.stringify(cart));
    updateCartUI();
}

// Cart UI Update
function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    elements.cartCount.textContent = totalItems > 99 ? '99+' : totalItems;

    if (totalItems === 0) {
        elements.cartCount.classList.add('hidden');
    } else {
        elements.cartCount.classList.remove('hidden');
    }

    let subtotal = 0;

    if (cart.length === 0) {
        elements.cartContainer.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center px-4 py-12">
                <div class="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-6 relative overflow-hidden">
                    <i class="fa-solid fa-cart-shopping text-3xl"></i>
                    <div class="absolute inset-0 bg-slate-200 opacity-20 transform -translate-x-full animate-[shimmer_2s_infinite]"></div>
                </div>
                <h4 class="text-lg font-bold text-slate-900 mb-2">Your cart is empty</h4>
                <p class="text-slate-500 text-sm mb-6 max-w-xs">Looks like you haven't added any premium items to your cart yet.</p>
                <button onclick="closeCartModal()" class="text-indigo-600 font-semibold px-6 py-2.5 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors">Start Shopping</button>
            </div>
        `;
    } else {
        elements.cartContainer.innerHTML = cart.map((item, i) => {
            subtotal += (item.price * item.quantity);
            return `
                <div class="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] relative group transition-all hover:border-indigo-100 mb-4" style="animation: slideLeft 0.3s ease forwards; animation-delay: ${i * 0.05}s; opacity: 0;">
                    <div class="relative w-20 h-20 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                    </div>
                    
                    <div class="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                            <h4 class="text-sm font-bold text-slate-900 leading-tight truncate pr-6">${item.name}</h4>
                            <p class="text-xs font-medium text-slate-500 mt-1">${item.category}</p>
                        </div>
                        
                        <div class="flex items-center justify-between mt-3">
                            <p class="font-black text-indigo-600">$${(item.price * item.quantity).toFixed(2)}</p>
                            
                            <div class="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200">
                                <button onclick="updateQty(${item.id}, -1)" class="w-6 h-6 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm rounded-md transition-all"><i class="fa-solid fa-minus text-[10px]"></i></button>
                                <span class="w-6 text-center text-xs font-bold text-slate-800">${item.quantity}</span>
                                <button onclick="updateQty(${item.id}, 1)" class="w-6 h-6 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm rounded-md transition-all"><i class="fa-solid fa-plus text-[10px]"></i></button>
                            </div>
                        </div>
                    </div>
                    
                    <button onclick="removeFromCart(${item.id})" class="absolute top-3 right-3 w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors focus:outline-none">
                        <i class="fa-solid fa-xmark text-xs"></i>
                    </button>
                </div>
            `;
        }).join('');
    }

    elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
}

// Add animation keyframe for cart items
document.head.insertAdjacentHTML('beforeend', `
<style>
@keyframes slideLeft {
    from { opacity: 0; transform: translateX(20px); }
    to { opacity: 1; transform: translateX(0); }
}
@keyframes shimmer {
    100% { transform: translateX(100%); }
}
</style>
`);

// Event Listeners setup
function setupEventListeners() {
    // Top Nav Search
    elements.searchInput.addEventListener('input', runFilters);

    // Category Changes
    elements.categoryFilters.addEventListener('change', (e) => {
        if (e.target.name === 'category') runFilters();
    });

    // Price Range
    elements.priceRange.addEventListener('input', (e) => {
        elements.priceDisplay.textContent = `$0 - $${e.target.value}`;
        runFilters();
    });

    // Sort Select
    elements.sortSelect.addEventListener('change', runFilters);

    // Reset Details
    elements.resetBtn.addEventListener('click', () => {
        elements.searchInput.value = '';
        const allCategoryRadio = elements.categoryFilters.querySelector('input[value="All"]');
        if (allCategoryRadio) allCategoryRadio.checked = true;

        elements.priceRange.value = elements.priceRange.max;
        elements.priceDisplay.textContent = `$0 - $${elements.priceRange.max}`;
        elements.sortSelect.value = 'default';

        runFilters();
    });

    // Modal Triggers
    elements.cartBtn.addEventListener('click', openCartModal);
    elements.closeCartBtn.addEventListener('click', closeCartModal);

    // Clicking on backdrop closes modal
    elements.cartModal.addEventListener('click', (e) => {
        if (e.target === elements.cartModal) closeCartModal();
    });

    // Keyboard Escape to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !elements.cartModal.classList.contains('hidden')) {
            closeCartModal();
        }
    });

    // Handle scroll for sticky transparent navbar
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.classList.add('shadow-md', 'backdrop-blur-xl', 'bg-white/95');
            nav.classList.remove('bg-white/85');
        } else {
            nav.classList.remove('shadow-md', 'backdrop-blur-xl', 'bg-white/95');
            nav.classList.add('bg-white/85');
        }
    });
}

// Modal Animation functions
window.openCartModal = function () {
    elements.cartModal.classList.remove('hidden');
    // lock body scroll
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
        elements.cartModal.classList.remove('opacity-0');
        elements.cartSidebar.classList.remove('translate-x-full');
    });
}

window.closeCartModal = function () {
    elements.cartModal.classList.add('opacity-0');
    elements.cartSidebar.classList.add('translate-x-full');

    // unlock body scroll
    document.body.style.overflow = '';

    setTimeout(() => {
        elements.cartModal.classList.add('hidden');
    }, 300);
}

// Modern Toast Notification
function showToast(message) {
    const existingToasts = document.querySelectorAll('.toast-msg');

    const toast = document.createElement('div');
    toast.className = `toast-msg fixed right-6 z-[110] bg-slate-900 border border-slate-700 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 transform translate-x-full opacity-0 transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]`;

    // Calculate Bottom position for stacking
    const bottomPos = 24 + (existingToasts.length * 70);
    toast.style.bottom = `${bottomPos}px`;

    toast.innerHTML = `
        <div class="w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center flex-shrink-0">
            <i class="fa-solid fa-check text-sm"></i>
        </div>
        <p class="text-sm font-medium tracking-wide">${message}</p>
    `;

    document.body.appendChild(toast);

    // Slide in
    requestAnimationFrame(() => {
        toast.classList.remove('translate-x-full', 'opacity-0');
    });

    // Slide out and remove
    setTimeout(() => {
        toast.classList.add('translate-x-full', 'opacity-0');
        toast.addEventListener('transitionend', () => toast.remove());

        // Re-adjust stacked toasts
        document.querySelectorAll('.toast-msg').forEach((t, index) => {
            if (t !== toast) {
                const newBottom = parseInt(t.style.bottom || 0) - 70;
                if (newBottom >= 24) t.style.bottom = `${newBottom}px`;
            }
        });
    }, 3500);
}

// Boot up
document.addEventListener('DOMContentLoaded', init);
