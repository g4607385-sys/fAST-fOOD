/* ================= 1. 40 TA FAST-FOOD MAHSULOTLARI BAZASI ================= */
const products = [
    // BURGER (6 ta)
    {
        id: 1,
        name: "Flame Double Cheese Burger",
        category: "Burger",
        price: 42000,
        featured: true,
        desc: "Ikki qavatli mol go'shti kotleti, eritilgan chedder pishlog'i va olovli maxsus sous.",
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Smoky BBQ Beef Burger",
        category: "Burger",
        price: 39000,
        featured: false,
        desc: "Tutunli barbekyu sousi, qovurilgan piyoz halqalari va suvli mol go'shti.",
        img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Crispy Chicken Zinger Burger",
        category: "Burger",
        price: 34000,
        featured: true,
        desc: "Qarsildoq panirovkadagi tovuq filesi, aysberg salati va sarimsoqli mayonez.",
        img: "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Jalapeno Spicy Monster",
        category: "Burger",
        price: 44000,
        featured: false,
        desc: "Achchiq xalapenyo qalampiri, chili sousi va ikki hissa pishloqli maxsus burger.",
        img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Classic Hamburger Royal",
        category: "Burger",
        price: 32000,
        featured: false,
        desc: "Yumshoq kunjutli bulochka, yangi pomidor, tuzlangan bodring va mol go'shti.",
        img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Mushroom Swiss Burger",
        category: "Burger",
        price: 41000,
        featured: false,
        desc: "Qovurilgan shampinyon qo'ziqorinlari va qaymoqli oq pishloq bilan boyitilgan ta'm.",
        img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=600&q=80"
    },

    // PIZZA (6 ta)
    {
        id: 7,
        name: "Pepperoni Inferno Pizza",
        category: "Pizza",
        price: 78000,
        featured: true,
        desc: "Ko'p miqdorda motsarella pishlog'i va dudlangan pepperoni kolbasalari.",
        img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Margarita Classic Italy",
        category: "Pizza",
        price: 62000,
        featured: false,
        desc: "Yangi rayhon barglari, tabiiy tomat sousi va cho'ziluvchan motsarella.",
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "BBQ Chicken Ranch Pizza",
        category: "Pizza",
        price: 82000,
        featured: false,
        desc: "Grilda pishgan tovuq bo'laklari, ranch sousi, qizil piyoz va pishloq.",
        img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Four Cheese (Quattro Formaggi)",
        category: "Pizza",
        price: 85000,
        featured: false,
        desc: "Motsarella, parmezan, chedder va dor-blyu pishloqlarining mukammal uyg'unligi.",
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Meat Lovers Supreme",
        category: "Pizza",
        price: 92000,
        featured: false,
        desc: "Mol go'shti, dudlangan kurka, pepperoni va sosiskalar bilan to'yingan pitsa.",
        img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Veggie Garden Pizza",
        category: "Pizza",
        price: 66000,
        featured: false,
        desc: "Bulg'or qalampiri, zaytun, qo'ziqorin, makkajo'xori va pomidor bo'laklari.",
        img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80"
    },

    // HOT-DOG (5 ta)
    {
        id: 13,
        name: "Royal Double Hot-Dog",
        category: "Hot-Dog",
        price: 26000,
        featured: true,
        desc: "Ikkita dudlangan sosiska, xantal, ketchup, qarsildoq piyoz va pishloq sousi.",
        img: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Chili Cheese Hot-Dog",
        category: "Hot-Dog",
        price: 28000,
        featured: false,
        desc: "Issiq chedder sousi va achchiq chili qalampiri bilan bezatilgan Amerika hot-dogi.",
        img: "https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Classic New York Hot-Dog",
        category: "Hot-Dog",
        price: 21000,
        featured: false,
        desc: "Yumshoq bulochka ichida mol go'shtli sosiska, tuzlangan bodring va xantal.",
        img: "https://images.unsplash.com/photo-1627054248949-21f77275a15f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        name: "BBQ Bacon Hot-Dog",
        category: "Hot-Dog",
        price: 29000,
        featured: false,
        desc: "Dudlangan mol go'shti bo'laklari va barbekyu sousi bilan boyitilgan hot-dog.",
        img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "French Baguette Hot-Dog",
        category: "Hot-Dog",
        price: 24000,
        featured: false,
        desc: "Qarsildoq fransuz bageti ichida maxsus sousli sosiska.",
        img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=600&q=80"
    },

    // LAVASH (5 ta)
    {
        id: 18,
        name: "Tandir Mol Go'shtli Lavash",
        category: "Lavash",
        price: 35000,
        featured: true,
        desc: "Yupqa xamir ichida sarxil mol go'shti, yangi pomidor, bodring, chips va maxsus sous.",
        img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Pishloqli Tovuq Lavash",
        category: "Lavash",
        price: 33000,
        featured: false,
        desc: "Grilda pishgan tovuq go'shti, eritilgan chedder pishlog'i va sarimsoqli sous.",
        img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Achchiq Qalampirli Lavash",
        category: "Lavash",
        price: 36000,
        featured: false,
        desc: "Olovli sous va xalapenyo qalampiri qo'shilgan to'yimli mol go'shtli lavash.",
        img: "https://images.unsplash.com/photo-1644704170910-a0cdf183649b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 21,
        name: "Mini Lavash Combo",
        category: "Lavash",
        price: 27000,
        featured: false,
        desc: "Yengil tamaddi uchun ideal o'lchamdagi klassik mol go'shtli lavash.",
        img: "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 22,
        name: "Mix Double Meat Lavash",
        category: "Lavash",
        price: 42000,
        featured: false,
        desc: "Mol va tovuq go'shti aralashmasi, ikki hissa pishloq va qarsildoq fri bilan.",
        img: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=600&q=80"
    },

    // SANDWICH (5 ta)
    {
        id: 23,
        name: "Club Sandwich Deluxe",
        category: "Sandwich",
        price: 34000,
        featured: true,
        desc: "Uch qavatli qovurilgan tost non, tovuq filesi, pishloq, tuxum va kartoshka fri.",
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 24,
        name: "Grilled Chicken Panini",
        category: "Sandwich",
        price: 31000,
        featured: false,
        desc: "Italiya chiabatta nonida pesto sousi, motsarella va tovuq go'shti.",
        img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 25,
        name: "Steak & Cheese Sub",
        category: "Sandwich",
        price: 38000,
        featured: false,
        desc: "Yupqa kesilgan mol go'shti steyki, karamellangan piyoz va pishloq.",
        img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 26,
        name: "Tuna Melt Sandwich",
        category: "Sandwich",
        price: 32000,
        featured: false,
        desc: "Tunes balig'i salati, eritilgan pishloq va yangi ko'katlar bilan.",
        img: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 27,
        name: "Crispy Chicken Toast",
        category: "Sandwich",
        price: 29000,
        featured: false,
        desc: "Qarsildoq tovuq striplari va asal-xantal sousili issiq sendvich.",
        img: "https://images.unsplash.com/photo-1621852004158-f3bc188ace2d?auto=format&fit=crop&w=600&q=80"
    },

    // FRIES (4 ta)
    {
        id: 28,
        name: "Classic Golden French Fries",
        category: "Fries",
        price: 16000,
        featured: false,
        desc: "Oltin rangda qovurilgan, ichi yumshoq va usti qarsildoq kartoshka fri.",
        img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 29,
        name: "Loaded Cheese & Jalapeno Fries",
        category: "Fries",
        price: 24000,
        featured: false,
        desc: "Issiq chedder pishloq sousi va achchiq qalampir bilan qoplangan fri.",
        img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 30,
        name: "Rustic Potato Wedges",
        category: "Fries",
        price: 19000,
        featured: false,
        desc: "Ziravorlar va sarimsoq kukuni bilan pechda pishirilgan qishloqcha kartoshka.",
        img: "https://images.unsplash.com/photo-1623238913973-21e45cced554?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 31,
        name: "Spicy Curly Fries",
        category: "Fries",
        price: 21000,
        featured: false,
        desc: "Spiral shaklidagi ziravorli va qarsildoq maxsus kartoshka.",
        img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=600&q=80"
    },

    // NUGGETS (4 ta)
    {
        id: 32,
        name: "Crispy Chicken Nuggets (9 dona)",
        category: "Nuggets",
        price: 25000,
        featured: false,
        desc: "100% tovuq ko'krak go'shtidan tayyorlangan oltin panirovkali naggetslar.",
        img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 33,
        name: "Hot & Spicy Chicken Wings (6 dona)",
        category: "Nuggets",
        price: 32000,
        featured: false,
        desc: "Achchiq marinadda pishirilgan qarsildoq tovuq qanotchalari.",
        img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 34,
        name: "Chicken Strips Tenders (5 dona)",
        category: "Nuggets",
        price: 28000,
        featured: false,
        desc: "Uzunchoq kesilgan suvli tovuq filesi bo'laklari va barbekyu sousi.",
        img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 35,
        name: "Mozzarella Cheese Sticks (6 dona)",
        category: "Nuggets",
        price: 26000,
        featured: false,
        desc: "Ichidagi motsarella pishlog'i cho'ziladigan issiq pishloqli tayoqchalar.",
        img: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?auto=format&fit=crop&w=600&q=80"
    },

    // DRINKS (5 ta)
    {
        id: 36,
        name: "Coca-Cola Ice Cold (0.5L)",
        category: "Drinks",
        price: 10000,
        featured: false,
        desc: "Muzdek tetiklantiruvchi klassik Coca-Cola ichimligi.",
        img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 37,
        name: "Fresh Strawberry Mojito",
        category: "Drinks",
        price: 18000,
        featured: false,
        desc: "Yangi qulupnay, laym, yalpiz barglari va muzdek gazlangan suv.",
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 38,
        name: "Chocolate Oreo Milkshake",
        category: "Drinks",
        price: 22000,
        featured: false,
        desc: "Muzqaymoq, sut va Oreo pechenyesi bilan tayyorlangan quyuq kokteyl.",
        img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 39,
        name: "Fresh Orange Juice (0.4L)",
        category: "Drinks",
        price: 19000,
        featured: false,
        desc: "100% yangi siqilgan tabiiy apelsin sharbati.",
        img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 40,
        name: "Iced Caramel Latte",
        category: "Drinks",
        price: 20000,
        featured: false,
        desc: "Yangi damlangan espresso, sovuq sut va karamel siropi.",
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
    }
];

/* ================= 2. GLOBAL STATE & HELPERS ================= */
let cart = JSON.parse(localStorage.getItem('flamebite_cart')) || [];
let currentCategory = 'All';
let searchQuery = '';

// Narxni chiroyli formatlash (masalan: 42 000 so'm)
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Toast xabarnoma ko'rsatish
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #FF6B00;"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-100%)';
        toast.style.transition = '0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

/* ================= 3. NAVBAR & SCROLL EFFEKTLARI ================= */
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

hamburgerBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburgerBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
});

document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburgerBtn.querySelector('i').className = 'fa-solid fa-bars';
    });
});

/* ================= 4. MENU RENDER & FILTERING ================= */
const menuGrid = document.getElementById('menuGrid');
const categoryFilters = document.getElementById('categoryFilters');
const searchInput = document.getElementById('searchInput');

function renderMenu() {
    const filtered = products.filter(item => {
        const matchesCat = currentCategory === 'All' || item.category === currentCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
        menuGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px; color: #B3B3B3;">
                <i class="fa-solid fa-utensils" style="font-size: 3rem; margin-bottom: 12px; color: #FF6B00;"></i>
                <h3>Afsuski, hech qanday taom topilmadi</h3>
                <p>Boshqa nom yoki kategoriya tanlab ko'ring.</p>
            </div>
        `;
        return;
    }

    menuGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-img-box">
                <span class="category-pill">${product.category}</span>
                <img src="${product.img}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn btn-outline btn-card" onclick="addToCart(${product.id})">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-primary btn-card" onclick="buyNow(${product.id})">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

categoryFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        renderMenu();
    }
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
});

function filterFromFooter(category) {
    currentCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    renderMenu();
}

/* ================= 5. CAROUSEL (SLIDER) FUNKSIYASI ================= */
const carouselTrack = document.getElementById('carouselTrack');
const carouselDots = document.getElementById('carouselDots');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');
const carouselWrapper = document.getElementById('carouselWrapper');

const featuredProducts = products.filter(p => p.featured);
let currentSlide = 0;
let autoSlideInterval;

function getSlidesPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

function initCarousel() {
    carouselTrack.innerHTML = featuredProducts.map(item => `
        <div class="carousel-slide">
            <img src="${item.img}" alt="${item.name}" class="carousel-img">
            <div class="carousel-body">
                <span class="sub-title" style="font-size: 0.75rem;">${item.category}</span>
                <h3 class="product-title">${item.name}</h3>
                <p class="product-desc">${item.desc}</p>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
                    <span class="product-price" style="margin:0;">${formatPrice(item.price)}</span>
                    <button class="btn btn-primary btn-card" onclick="addToCart(${item.id})">
                        <i class="fa-solid fa-plus"></i> Savatchaga
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    updateCarouselDots();
    updateCarouselPosition();
    startAutoSlide();
}

function updateCarouselDots() {
    const slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, featuredProducts.length - slidesPerView);
    carouselDots.innerHTML = '';

    for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.className = `dot ${i === currentSlide ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            currentSlide = i;
            updateCarouselPosition();
        });
        carouselDots.appendChild(dot);
    }
}

function updateCarouselPosition() {
    const slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, featuredProducts.length - slidesPerView);
    if (currentSlide > maxIndex) currentSlide = 0;
    if (currentSlide < 0) currentSlide = maxIndex;

    const slideWidthPercent = 100 / slidesPerView;
    carouselTrack.style.transform = `translateX(-${currentSlide * slideWidthPercent}%)`;

    document.querySelectorAll('.dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
    });
}

function nextSlide() {
    const slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, featuredProducts.length - slidesPerView);
    currentSlide = currentSlide >= maxIndex ? 0 : currentSlide + 1;
    updateCarouselPosition();
}

function prevSlide() {
    const slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, featuredProducts.length - slidesPerView);
    currentSlide = currentSlide <= 0 ? maxIndex : currentSlide - 1;
    updateCarouselPosition();
}

function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(nextSlide, 3500);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

nextSlideBtn.addEventListener('click', () => {
    nextSlide();
    startAutoSlide();
});

prevSlideBtn.addEventListener('click', () => {
    prevSlide();
    startAutoSlide();
});

carouselWrapper.addEventListener('mouseenter', stopAutoSlide);
carouselWrapper.addEventListener('mouseleave', startAutoSlide);
window.addEventListener('resize', () => {
    updateCarouselDots();
    updateCarouselPosition();
});

/* ================= 6. SHOPPING CART (SAVATCHA) ================= */
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartBadge = document.getElementById('cartBadge');
const cartTotalEl = document.getElementById('cartTotal');
const deliveryFeeEl = document.getElementById('deliveryFee');
const checkoutBtn = document.getElementById('checkoutBtn');

function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
}

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function saveCart() {
    localStorage.setItem('flamebite_cart', JSON.stringify(cart));
    renderCart();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    showToast(`"${product.name}" savatchaga qo'shildi!`);
}

function buyNow(productId) {
    addToCart(productId);
    openCart();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    saveCart();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
}

function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-bag-shopping"></i>
                <h4>Savatchangiz bo'sh</h4>
                <p>Menyudan mazali taomlarni tanlang!</p>
            </div>
        `;
        deliveryFeeEl.textContent = "0 so'm";
        cartTotalEl.textContent = "0 so'm";
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${formatPrice(item.price * item.qty)}</span>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="O'chirish">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const delivery = subtotal >= 100000 ? 0 : 15000;
    const grandTotal = subtotal + delivery;

    deliveryFeeEl.textContent = delivery === 0 ? "Bepul!" : formatPrice(delivery);
    cartTotalEl.textContent = formatPrice(grandTotal);
}

/* ================= 7. CHECKOUT JARAYONI ================= */
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutSummaryText = document.getElementById('checkoutSummaryText');

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast("Avval savatchaga mahsulot qo'shing!");
        return;
    }

    const orderNum = Math.floor(1000 + Math.random() * 9000);
    const totalText = cartTotalEl.textContent;
    checkoutSummaryText.textContent = `Buyurtma raqami: #FB-${orderNum}. Jami to'lov: ${totalText}. Kuryerimiz 25 daqiqada yetib boradi!`;

    closeCart();
    checkoutModal.classList.add('active');
    cart = [];
    saveCart();
});

closeCheckoutBtn.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

/* ================= 8. LOGIN / REGISTER MODAL & VALIDATION ================= */
const authModal = document.getElementById('authModal');
const openAuthBtn = document.getElementById('openAuthBtn');
const mobileAuthBtn = document.getElementById('mobileAuthBtn');
const closeAuthBtn = document.getElementById('closeAuthBtn');
const loginTabBtn = document.getElementById('loginTabBtn');
const registerTabBtn = document.getElementById('registerTabBtn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const userDisplay = document.getElementById('userDisplay');

function openAuthModal() {
    navLinks.classList.remove('active');
    authModal.classList.add('active');
}

function closeAuthModal() {
    authModal.classList.remove('active');
}

openAuthBtn.addEventListener('click', openAuthModal);
mobileAuthBtn.addEventListener('click', openAuthModal);
closeAuthBtn.addEventListener('click', closeAuthModal);

authModal.addEventListener('click', (e) => {
    if (e.target === authModal) closeAuthModal();
});

loginTabBtn.addEventListener('click', () => {
    loginTabBtn.classList.add('active');
    registerTabBtn.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
});

registerTabBtn.addEventListener('click', () => {
    registerTabBtn.classList.add('active');
    loginTabBtn.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Email tekshirish funksiyasi
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Telefon tekshirish funksiyasi
function isValidPhone(phone) {
    return /^\+?[0-9]{9,15}$/.test(phone.replace(/\s+/g, ''));
}

// Login Form Validation
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const emailErr = document.getElementById('loginEmailError');
    const passErr = document.getElementById('loginPasswordError');

    emailErr.textContent = '';
    passErr.textContent = '';
    let valid = true;

    if (!isValidEmail(email)) {
        emailErr.textContent = "To'g'ri email manzil kiriting!";
        valid = false;
    }
    if (password.length < 6) {
        passErr.textContent = "Parol kamida 6 ta belgidan iborat bo'lishi kerak!";
        valid = false;
    }

    if (valid) {
        const userName = email.split('@')[0];
        userDisplay.textContent = userName;
        closeAuthModal();
        showToast(`Xush kelibsiz, ${userName}!`);
        loginForm.reset();
    }
});

// Register Form Validation
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value.trim();

    const nameErr = document.getElementById('regNameError');
    const emailErr = document.getElementById('regEmailError');
    const phoneErr = document.getElementById('regPhoneError');
    const passErr = document.getElementById('regPasswordError');

    nameErr.textContent = '';
    emailErr.textContent = '';
    phoneErr.textContent = '';
    passErr.textContent = '';

    let valid = true;

    if (name.length < 3) {
        nameErr.textContent = "Ism kamida 3 ta harfdan iborat bo'lsin!";
        valid = false;
    }
    if (!isValidEmail(email)) {
        emailErr.textContent = "Yaroqli email manzil kiriting!";
        valid = false;
    }
    if (!isValidPhone(phone)) {
        phoneErr.textContent = "Telefon raqamni to'g'ri kiriting (masalan: +998901234567)!";
        valid = false;
    }
    if (password.length < 6) {
        passErr.textContent = "Parol kamida 6 ta belgi bo'lishi shart!";
        valid = false;
    }

    if (valid) {
        userDisplay.textContent = name;
        closeAuthModal();
        showToast(`Tabriklaymiz, ${name}! Ro'yxatdan o'tdingiz.`);
        registerForm.reset();
    }
});

// Contact form submit
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("Xabaringiz muvaffaqiyatli yuborildi! Tez orada bog'lanamiz.");
    e.target.reset();
});

/* ================= 9. SCROLL REVEAL ANIMATION ================= */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

/* ================= 10. INITIALIZE APP ================= */
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    initCarousel();
    renderCart();
});













