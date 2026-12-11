// ==================== 全局变量 ====================
let currentSlide = 0;
let slides = [];
let cart = [];
let currentUser = null;

// ==================== 页面加载初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    loadUserData();
    loadCartData();
    initCarousel();
    initRecommendedDishes();
    updateCartBadge();
}

// ==================== 用户数据管理 ====================
function loadUserData() {
    const userData = localStorage.getItem('currentUser');
    currentUser = userData ? JSON.parse(userData) : null;
    updateUserButton();
}

function updateUserButton() {
    const userBtn = document.getElementById('user-btn');
    if (!userBtn) return;
    
    if (currentUser) {
        userBtn.innerHTML = `<i class="fa fa-user"></i> ${currentUser.username}`;
        userBtn.onclick = () => window.location.href = 'pages/user/member-index.html';
    } else {
        userBtn.innerHTML = `<i class="fa fa-user"></i> 登录`;
        userBtn.onclick = () => window.location.href = 'pages/user/login.html';
    }
}

// ==================== 购物车管理 ====================
function loadCartData() {
    const cartData = localStorage.getItem('cart');
    cart = cartData ? JSON.parse(cartData) : [];
}

function saveCartData() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(dish) {
    if (!currentUser) {
        showToast('请先登录', 'error');
        setTimeout(() => {
            window.location.href = 'pages/user/login.html';
        }, 1000);
        return;
    }
    
    const existingItem = cart.find(item => item.id === dish.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            image: dish.image,
            quantity: 1
        });
    }
    
    saveCartData();
    updateCartBadge();
    showToast(`${dish.name} 已加入购物车`, 'success');
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
}

// ==================== 轮播图功能 ====================
function initCarousel() {
    slides = [
        {
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200',
            title: '新鲜食材，品质保证',
            subtitle: '精选优质食材，为您呈现美味佳肴',
            btnText: '立即点餐',
            link: 'pages/menu/dish-list.html'
        },
        {
            image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200',
            title: '专业厨师，精心烹饪',
            subtitle: '经验丰富的大厨团队，打造地道美食',
            btnText: '查看菜品',
            link: 'pages/menu/dish-list.html'
        },
        {
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200',
            title: '舒适环境，惬意体验',
            subtitle: '优雅的用餐环境，让您享受美好时光',
            btnText: '了解更多',
            link: 'pages/environment/environment.html'
        }
    ];
    
    renderCarousel();
    startAutoPlay();
}

function renderCarousel() {
    const carouselSlides = document.getElementById('carousel-slides');
    const carouselDots = document.getElementById('carousel-dots');
    
    if (!carouselSlides || !carouselDots) return;
    
    carouselSlides.innerHTML = slides.map((slide, index) => `
        <div class="carousel-slide ${index === 0 ? 'active' : ''}">
            <img src="${slide.image}" alt="${slide.title}">
            <div class="carousel-content">
                <h2>${slide.title}</h2>
                <p>${slide.subtitle}</p>
                <a href="${slide.link}" class="carousel-btn">${slide.btnText}</a>
            </div>
        </div>
    `).join('');
    
    carouselDots.innerHTML = slides.map((_, index) => `
        <div class="carousel-dot ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></div>
    `).join('');
}

function goToSlide(index) {
    const slideElements = document.querySelectorAll('.carousel-slide');
    const dotElements = document.querySelectorAll('.carousel-dot');
    
    slideElements[currentSlide].classList.remove('active');
    dotElements[currentSlide].classList.remove('active');
    
    currentSlide = index;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slideElements[currentSlide].classList.add('active');
    dotElements[currentSlide].classList.add('active');
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

let autoPlayTimer;
function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, 4000);
}

function stopAutoPlay() {
    clearInterval(autoPlayTimer);
}

// ==================== 推荐菜品 ====================
function initRecommendedDishes() {
    const recommendedDishes = [
        {
            id: 'd1',
            name: '招牌红烧肉',
            desc: '选用优质五花肉，肥而不腻，入口即化',
            price: 58,
            originalPrice: 68,
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
        },
        {
            id: 'd2',
            name: '糖醋排骨',
            desc: '外酥里嫩，酸甜适口，经典家常菜',
            price: 48,
            originalPrice: 56,
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400'
        },
        {
            id: 'd3',
            name: '扬州炒饭',
            desc: '粒粒分明，香气扑鼻，配料丰富',
            price: 32,
            originalPrice: 38,
            image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400'
        },
        {
            id: 'd4',
            name: '蟹黄汤包',
            desc: '皮薄馅大，汤汁鲜美，蟹黄浓郁',
            price: 68,
            originalPrice: 78,
            image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400'
        }
    ];
    
    renderRecommendedDishes(recommendedDishes);
}

function renderRecommendedDishes(dishes) {
    const dishGrid = document.getElementById('dish-grid');
    if (!dishGrid) return;
    
    dishGrid.innerHTML = dishes.map(dish => `
        <div class="dish-card" onclick="goToDishDetail('${dish.id}')">
            <img src="${dish.image}" alt="${dish.name}" class="dish-img">
            <div class="dish-info">
                <h3 class="dish-name">${dish.name}</h3>
                <p class="dish-desc">${dish.desc}</p>
                <div class="dish-footer">
                    <div class="dish-price">
                        ¥${dish.price}
                        <small>¥${dish.originalPrice}</small>
                    </div>
                    <button class="add-cart-btn" onclick="event.stopPropagation(); addToCart(${JSON.stringify(dish).replace(/"/g, '&quot;')})">
                        加入购物车
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function goToDishDetail(dishId) {
    window.location.href = `pages/menu/dish-detail.html?id=${dishId}`;
}

// ==================== Toast 提示 ====================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) {
        const toastDiv = document.createElement('div');
        toastDiv.id = 'toast-container';
        toastDiv.className = 'toast-container';
        document.body.appendChild(toastDiv);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'check-circle' : 'times-circle';
    toast.innerHTML = `
        <i class="fa fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    document.getElementById('toast-container').appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 添加滑出动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== 工具函数 ====================
function getRootPath() {
    const path = window.location.pathname;
    const depth = path.split('/').filter(p => p && !p.endsWith('.html')).length;
    return '../'.repeat(depth) || './';
}
