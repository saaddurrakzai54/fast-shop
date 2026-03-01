// Comprehensive Product Database
const products = [
    {
        id: 1,
        title: "وائرلیس شور منسوخی ہیڈ فونز",
        category: "الیکٹرانکس",
        price: 12500,
        oldPrice: 18000,
        rating: 4.8,
        reviews: 1250,
        image: "🎧",
        offer: "30% آف",
        isFlash: true
    },
    {
        id: 2,
        title: "سمارٹ واچ الٹرا سیریز",
        category: "الیکٹرانکس",
        price: 8500,
        oldPrice: 12000,
        rating: 4.7,
        reviews: 850,
        image: "⌚",
        offer: "29% آف",
        isFlash: true
    },
    {
        id: 3,
        title: "پیشہ ورانہ محفلِ موسیقی سپیکر",
        category: "آڈیو",
        price: 4500,
        oldPrice: 7000,
        rating: 4.9,
        reviews: 430,
        image: "🔊",
        offer: "35% آف",
        isFlash: true
    },
    {
        id: 4,
        title: "جدید میک اپ کٹ - پروفیشنل",
        category: "خوبصورتی",
        price: 3200,
        oldPrice: 5500,
        rating: 4.6,
        reviews: 2100,
        image: "💄",
        offer: "41% آف",
        isFlash: true
    },
    {
        id: 5,
        title: "مردانہ چمڑے کا والٹ",
        category: "فیشن",
        price: 1200,
        oldPrice: 2000,
        rating: 4.5,
        reviews: 980,
        image: "👛",
        offer: "40% آف"
    },
    {
        id: 6,
        title: "پریمیم کاٹن شرٹ - سیاہ",
        category: "فیشن",
        price: 2500,
        oldPrice: 3500,
        rating: 4.4,
        reviews: 560,
        image: "👕",
        offer: "28% آف"
    },
    {
        id: 7,
        title: "خواتین کا لگژری ہینڈ بیگ",
        category: "فیشن",
        price: 5500,
        oldPrice: 9000,
        rating: 4.9,
        reviews: 120,
        image: "👜",
        offer: "38% آف"
    },
    {
        id: 8,
        title: "سپورٹس رننگ شوز",
        category: "کھیل",
        price: 4200,
        oldPrice: 6500,
        rating: 4.3,
        reviews: 340,
        image: "👟",
        offer: "35% آف"
    },
    {
        id: 9,
        title: "آرام دہ صوفہ سیٹ - 3 سیٹر",
        category: "فرنیچر",
        price: 45000,
        oldPrice: 60000,
        rating: 4.7,
        reviews: 45,
        image: "🛋️",
        offer: "25% آف"
    },
    {
        id: 10,
        title: "باورچی خانے کا جدید سیٹ",
        category: "گھر",
        price: 15500,
        oldPrice: 22000,
        rating: 4.8,
        reviews: 89,
        image: "🍳",
        offer: "29% آف"
    },
    {
        id: 11,
        title: "سمارٹ ایل ای ڈی بلب",
        category: "الیکٹرانکس",
        price: 850,
        oldPrice: 1200,
        rating: 4.5,
        reviews: 1500,
        image: "💡",
        offer: "29% آف"
    },
    {
        id: 12,
        title: "پیشہ ورانہ کیمرا لینس",
        category: "الیکٹرانکس",
        price: 85000,
        oldPrice: 110000,
        rating: 4.9,
        reviews: 23,
        image: "📷",
        offer: "22% آف"
    },
    {
        id: 13,
        title: "وائرلیس گیمنگ ماؤس",
        category: "الیکٹرانکس",
        price: 3500,
        oldPrice: 5000,
        rating: 4.8,
        reviews: 780,
        image: "🖱️",
        offer: "30% آف"
    },
    {
        id: 14,
        title: "تیز رفتار ایکسٹرنل ہارڈ ڈرائیو",
        category: "الیکٹرانکس",
        price: 12000,
        oldPrice: 15000,
        rating: 4.7,
        reviews: 560,
        image: "💾",
        offer: "20% آف"
    },
    {
        id: 15,
        title: "مردانہ سن گلاسز - پولرائزڈ",
        category: "فیشن",
        price: 1800,
        oldPrice: 3000,
        rating: 4.6,
        reviews: 1200,
        image: "🕶️",
        offer: "40% آف"
    },
    {
        id: 16,
        title: "بچوں کا کھلونا - ریموٹ کنٹرول",
        category: "کھیل",
        price: 4500,
        oldPrice: 6500,
        rating: 4.5,
        reviews: 340,
        image: "🏎️",
        offer: "30% آف"
    },
    {
        id: 17,
        title: "گیمنگ کرسی - آرام دہ",
        category: "فرنیچر",
        price: 25000,
        oldPrice: 35000,
        rating: 4.8,
        reviews: 110,
        image: "💺",
        offer: "28% آف"
    },
    {
        id: 18,
        title: "الیکٹرک کیٹل - 2 لیٹر",
        category: "گھر",
        price: 3200,
        oldPrice: 4500,
        rating: 4.4,
        reviews: 670,
        image: "☕",
        offer: "28% آف"
    },
    {
        id: 19,
        title: "وائرلیس کی بورڈ - سلم ڈیزائن",
        category: "الیکٹرانکس",
        price: 2800,
        oldPrice: 4000,
        rating: 4.5,
        reviews: 430,
        image: "⌨️",
        offer: "30% آف"
    },
    {
        id: 20,
        title: "جدید دیوار گھڑی",
        category: "گھر",
        price: 1500,
        oldPrice: 2500,
        rating: 4.3,
        reviews: 890,
        image: "🕒",
        offer: "40% آف"
    }
];

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
    initProducts();
    initTimer();
    initAnimations();
    initInteractions();
});

function initProducts() {
    const flashGrid = document.getElementById('flash-products');
    const mainGrid = document.getElementById('main-products');

    // Filter flash products
    const flashItems = products.filter(p => p.isFlash);
    const regularItems = products.filter(p => !p.isFlash);

    if (flashGrid) flashGrid.innerHTML = flashItems.map(p => createProductCard(p)).join('');
    if (mainGrid) mainGrid.innerHTML = regularItems.map(p => createProductCard(p)).join('');
}

function createProductCard(p) {
    return `
        <div class="product-card animate-in">
            <span class="badge-offer">${p.offer}</span>
            <div class="img-container">
                ${p.image}
            </div>
            <div class="card-body">
                <span class="card-cat">${p.category}</span>
                <h3 class="card-title">${p.title}</h3>
                <div class="rating-stars">
                    ${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}
                    <span>(${p.reviews.toLocaleString()} تبصرے)</span>
                </div>
                <div class="price-row">
                    <span class="current-price">روپے ${p.price.toLocaleString()}</span>
                    <span class="old-price">روپے ${p.oldPrice.toLocaleString()}</span>
                </div>
                <button class="add-btn" onclick="addToCart(${p.id})">کارٹ میں شامل کریں</button>
            </div>
        </div>
    `;
}

// Cart Management
let cart = 0;
function addToCart(id) {
    cart++;
    updateCartUI();
    showToast();
}

function updateCartUI() {
    const count = document.querySelector('.cart-count');
    if (count) {
        count.textContent = cart;
        count.style.transform = 'scale(1.5)';
        setTimeout(() => count.style.transform = 'scale(1)', 300);
    }
}

function showToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.add('active');
        setTimeout(() => toast.classList.remove('active'), 3000);
    }
}

// Countdown Timer
function initTimer() {
    const timerDisplay = document.getElementById('timer');
    if (!timerDisplay) return;

    let time = 86400; // 24 hours in seconds
    setInterval(() => {
        time--;
        const h = Math.floor(time / 3600);
        const m = Math.floor((time % 3600) / 60);
        const s = time % 60;
        timerDisplay.innerHTML = `
            <span>${h.toString().padStart(2, '0')}</span> : 
            <span>${m.toString().padStart(2, '0')}</span> : 
            <span>${s.toString().padStart(2, '0')}</span>
        `;
    }, 1000);
}

// Intersection Observer for Animations
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
}

// Additional Interactions
function initInteractions() {
    // Search focus effect
    const search = document.querySelector('.search-box input');
    if (search) {
        search.addEventListener('focus', () => {
            document.querySelector('.search-box').style.borderColor = '#ff5a00';
        });
        search.addEventListener('blur', () => {
            document.querySelector('.search-box').style.borderColor = 'transparent';
        });
    }
}
