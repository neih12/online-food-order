
// ==================== Header Component ====================

function renderHeader(activePage = 'home') {
    const root = getRootPath();
    const user = getCurrentUser();
    const isLoggedIn = !!user;
    
    const navItems = [
        { id: 'home', label: '首页', href: `${root}index.html` },
        { id: 'menu', label: '菜品大全', href: `${root}pages/menu/dish-list.html` },
        { id: 'chef', label: '厨师团队', href: `${root}pages/chef/chef-list.html` },
        { id: 'environment', label: '餐厅环境', href: `${root}pages/environment/environment.html` },
        { id: 'announcement', label: '公告中心', href: `${root}pages/announcement/announcement-list.html` },
        { id: 'feedback', label: '留言反馈', href: `${root}pages/feedback/feedback.html` },
        { id: 'about', label: '关于我们', href: `${root}pages/about/about.html` }
    ];
    
    const headerHTML = `
        <header class="header">
            <div class="container">
                <div class="header-inner flex-between">
                    <a href="${root}index.html" class="logo">
                        <i class="fa fa-utensils"></i>
                        <span>美味餐厅</span>
                    </a>
                    
                    <nav class="nav-links flex gap-30">
                        ${navItems.map(item => `
                            <a href="${item.href}" 
                               class="nav-link ${activePage === item.id ? 'active' : ''}">
                                ${item.label}
                            </a>
                        `).join('')}
                    </nav>
                    
                    <div class="header-actions flex-center gap-20">
                        <a href="${root}pages/cart/shopping-cart.html" class="cart-icon">
                            <i class="fa fa-shopping-cart"></i>
                            <span class="cart-count" style="display: none;">0</span>
                        </a>
                        
                        ${isLoggedIn ? `
                            <div class="user-dropdown">
                                <div class="user-info flex-center gap-10" onclick="toggleUserMenu()">
                                    <div class="user-avatar">
                                        ${user.username.charAt(0).toUpperCase()}
                                    </div>
                                    <span>${user.username}</span>
                                    <i class="fa fa-caret-down"></i>
                                </div>
                                <div class="dropdown-menu" id="user-dropdown-menu">
                                    <a href="${root}pages/user/member-index.html" class="dropdown-item">
                                        <i class="fa fa-user"></i> 会员中心
                                    </a>
                                    <a href="${root}pages/user/order-list.html" class="dropdown-item">
                                        <i class="fa fa-list"></i> 我的订单
                                    </a>
                                    <a href="${root}pages/user/favorites.html" class="dropdown-item">
                                        <i class="fa fa-heart"></i> 我的收藏
                                    </a>
                                    <a href="${root}pages/user/address-manage.html" class="dropdown-item">
                                        <i class="fa fa-map-marker"></i> 地址管理
                                    </a>
                                    <a href="${root}pages/user/profile.html" class="dropdown-item">
                                        <i class="fa fa-cog"></i> 个人设置
                                    </a>
                                    <hr style="border: none; border-top: 1px solid #eee; margin: 8px 0;">
                                    <a href="javascript:void(0)" class="dropdown-item logout-btn" onclick="handleLogout()">
                                        <i class="fa fa-sign-out"></i> 退出登录
                                    </a>
                                </div>
                            </div>
                        ` : `
                            <div class="auth-links flex gap-10">
                                <a href="${root}pages/user/login.html" class="btn btn-sm btn-outline">登录</a>
                                <a href="${root}pages/user/register.html" class="btn btn-sm btn-primary">注册</a>
                            </div>
                        `}
                        
                        <button class="mobile-menu-btn" onclick="toggleMobileMenu()">
                            <i class="fa fa-bars"></i>
                        </button>
                    </div>
                </div>
            </div>
            
            <nav class="mobile-nav" id="mobile-nav">
                ${navItems.map(item => `
                    <a href="${item.href}" 
                       class="mobile-nav-link ${activePage === item.id ? 'active' : ''}">
                        ${item.label}
                    </a>
                `).join('')}
                ${isLoggedIn ? `
                    <a href="${root}pages/user/member-index.html" class="mobile-nav-link">会员中心</a>
                    <a href="javascript:void(0)" class="mobile-nav-link logout-btn" onclick="handleLogout()">退出登录</a>
                ` : `
                    <a href="${root}pages/user/login.html" class="mobile-nav-link">登录</a>
                    <a href="${root}pages/user/register.html" class="mobile-nav-link">注册</a>
                `}
            </nav>
        </header>
    `;
    
    document.write(headerHTML);
}

// 切换用户菜单
function toggleUserMenu() {
    const menu = document.getElementById('user-dropdown-menu');
    menu.classList.toggle('show');
}

// 切换移动端菜单
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-nav');
    menu.classList.toggle('show');
}

// 处理退出登录（带确认提示）
function handleLogout() {
    if (!confirm('确定要退出登录吗？')) {
        return;
    }
    
    logout();
    
    setTimeout(() => {
        const root = getRootPath();
        if (window.location.pathname.includes('user/')) {
            window.location.href = `${root}index.html`;
        } else {
            window.location.reload();
        }
    }, 500);
}

// 点击页面其他地方关闭菜单
document.addEventListener('click', function(e) {
    const userDropdown = document.querySelector('.user-dropdown');
    const menu = document.getElementById('user-dropdown-menu');
    
    if (userDropdown && menu && !userDropdown.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// ==================== Footer Component ====================

function renderFooter() {
    const root = getRootPath();
    
    const footerHTML = `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div>
                        <h3 class="footer-title">关于餐厅</h3>
                        <p style="color: #bdc3c7; line-height: 1.8;">
                            我们致力于为每一位顾客提供最美味的菜品和最贴心的服务，
                            选用新鲜优质的食材，用心烹制每一道佳肴。
                        </p>
                    </div>
                    
                    <div>
                        <h3 class="footer-title">快速链接</h3>
                        <div class="footer-links">
                            <a href="${root}index.html">首页</a>
                            <a href="${root}pages/menu/dish-list.html">菜品大全</a>
                            <a href="${root}pages/announcement/announcement-list.html">公告中心</a>
                            <a href="${root}pages/feedback/feedback.html">留言反馈</a>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="footer-title">联系我们</h3>
                        <div class="footer-contact">
                            <p><i class="fa fa-phone"></i> 400-888-8888</p>
                            <p><i class="fa fa-envelope"></i> service@delicious.com</p>
                            <p><i class="fa fa-map-marker"></i> 上海市浦东新区美食街88号</p>
                            <p><i class="fa fa-clock-o"></i> 营业时间：10:00 - 22:00</p>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="footer-title">关注我们</h3>
                        <div class="flex gap-15" style="margin-top: 15px;">
                            <a href="#" style="width: 40px; height: 40px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; transition: 0.3s;">
                                <i class="fa fa-weixin"></i>
                            </a>
                            <a href="#" style="width: 40px; height: 40px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; transition: 0.3s;">
                                <i class="fa fa-weibo"></i>
                            </a>
                            <a href="#" style="width: 40px; height: 40px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; transition: 0.3s;">
                                <i class="fa fa-instagram"></i>
                            </a>
                        </div>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <p>&copy; 2024 美味餐厅 版权所有 | 沪ICP备12345678号</p>
                </div>
            </div>
        </footer>
    `;
    
    document.write(footerHTML);
}

// ==================== Common Elements ====================

// 渲染页面头部
function renderPageHeader(title, subtitle = '') {
    return `
        <div class="page-header">
            <div class="container">
                <h1>${title}</h1>
                ${subtitle ? `<p>${subtitle}</p>` : ''}
            </div>
        </div>
    `;
}

// 渲染空状态
function renderEmptyState(icon, title, description = '', button = null) {
    return `
        <div class="empty-state">
            <i class="fa fa-${icon}"></i>
            <h3>${title}</h3>
            ${description ? `<p>${description}</p>` : ''}
            ${button ? button : ''}
        </div>
    `;
}

// 渲染菜品卡片
function renderDishCard(dish, root = './') {
    const isFav = isLoggedIn() && isFavorite(dish.id);
    
    return `
        <div class="dish-card" onclick="viewDishDetail('${dish.id}')">
            <img src="${dish.image}" alt="${dish.name}" class="dish-card-img">
            <div class="dish-card-body">
                <div class="flex-between" style="margin-bottom: 8px;">
                    <h3 class="dish-card-title">${dish.name}</h3>
                    <button class="btn btn-sm" 
                            style="background: transparent; border: none; padding: 4px; color: ${isFav ? '#e74c3c' : '#ccc'}"
                            onclick="event.stopPropagation(); toggleFavorite('${dish.id}'); this.style.color = isFavorite('${dish.id}') ? '#e74c3c' : '#ccc'">
                        <i class="fa fa-heart"></i>
                    </button>
                </div>
                <p class="dish-card-desc">${dish.description}</p>
                <div class="dish-card-footer flex-between">
                    <div>
                        <span class="dish-price">¥${dish.price}</span>
                        ${dish.originalPrice ? `<small>¥${dish.originalPrice}</small>` : ''}
                    </div>
                    <div class="dish-rating">
                        <i class="fa fa-star"></i>
                        <span>${dish.rating}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 查看菜品详情
function viewDishDetail(dishId) {
    if (isLoggedIn()) {
        addToHistory(dishId);
    }
    const root = getRootPath();
    window.location.href = `${root}pages/menu/dish-detail.html?id=${dishId}`;
}

// 渲染模态框
function renderModal(modalId, title, content, footer = '') {
    return `
        <div class="modal-overlay" id="${modalId}">
            <div class="modal">
                <div class="modal-header">
                    <h3 class="modal-title">${title}</h3>
                    <button class="modal-close" onclick="closeModal('${modalId}')">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
            </div>
        </div>
    `;
}

// 打开模态框
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

// 关闭模态框
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// 点击遮罩层关闭模态框
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('show');
    }
});
