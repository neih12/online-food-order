
// ==================== Utility Functions ====================

// 生成唯一ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 格式化日期
function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// 显示Toast提示
let toastTimer = null;
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) {
        const toastDiv = document.createElement('div');
        toastDiv.id = 'toast-container';
        toastDiv.className = 'toast-container';
        document.body.appendChild(toastDiv);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'times-circle';
    
    toast.innerHTML = `
        <i class="fa fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    document.getElementById('toast-container').appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 验证手机号
function validatePhone(phone) {
    return /^1[3-9]\d{9}$/.test(phone);
}

// 验证密码（6-20位）
function validatePassword(password) {
    return password.length >= 6;
}

// 验证用户名（2-20个字符）
function validateUsername(username) {
    return username.length >= 2 && username.length <= 20;
}

// ==================== Storage Functions ====================

// 存储数据
function setData(key, value) {
    if (value === null || value === undefined) {
        localStorage.removeItem(key);
    } else {
        localStorage.setItem(key, JSON.stringify(value));
    }
}

// 获取数据
function getData(key, defaultValue = null) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
}

// ==================== Auth Functions ====================

// 初始化测试用户
function initTestUsers() {
    const users = getData('users', []);
    
    if (!users.find(u => u.username === 'user123')) {
        users.push({
            id: 'user_test_001',
            username: 'user123',
            phone: '13800138000',
            password: '123456',
            avatar: null,
            createTime: formatDate(new Date())
        });
    }
    
    setData('users', users);
}

// 检查登录状态
function isLoggedIn() {
    return !!getCurrentUser();
}

// 获取当前登录用户
function getCurrentUser() {
    return getData('currentUser');
}

// 设置当前用户
function setCurrentUser(user) {
    if (user) {
        user.loginTime = formatDate(new Date());
    }
    setData('currentUser', user);
}

// 用户登录（支持手机号或用户名）
function login(loginName, password) {
    initTestUsers();
    const users = getData('users', []);
    const user = users.find(u => (u.phone === loginName || u.username === loginName) && u.password === password);
    
    if (user) {
        const { password: _, ...userInfo } = user;
        setCurrentUser(userInfo);
        return { success: true, user: userInfo };
    }
    
    if (loginName.length >= 2 && password.length >= 6) {
        const newUser = {
            id: generateId(),
            username: /^1[3-9]\d{9}$/.test(loginName) ? '用户' + loginName.slice(-4) : loginName,
            phone: /^1[3-9]\d{9}$/.test(loginName) ? loginName : '',
            password: password,
            avatar: null,
            createTime: formatDate(new Date())
        };
        users.push(newUser);
        setData('users', users);
        
        const { password: _, ...userInfo } = newUser;
        setCurrentUser(userInfo);
        return { success: true, user: userInfo };
    }
    
    return { success: false, message: '账号或密码错误' };
}

// 用户注册
function register(username, phone, password) {
    const users = getData('users', []);
    
    // 检查用户名是否已存在
    if (users.find(u => u.username === username)) {
        return { success: false, message: '用户名已被注册' };
    }
    
    // 检查手机号是否已存在
    if (users.find(u => u.phone === phone)) {
        return { success: false, message: '该手机号已注册' };
    }
    
    const newUser = {
        id: generateId(),
        username,
        phone,
        password,
        avatar: null,
        createTime: formatDate(new Date())
    };
    
    users.push(newUser);
    setData('users', users);
    
    return { success: true };
}

// 用户登出（核心函数）
function logout() {
    setData('currentUser', null);
    sessionStorage.removeItem('currentUser');
    
    if (typeof showToast === 'function') {
        showToast('已退出登录', 'success');
    }
}

// 处理登出并刷新（带确认提示）
function handleLogout(confirmBefore = true) {
    if (confirmBefore) {
        if (!confirm('确定要退出登录吗？')) {
            return;
        }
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

// 更新导航栏状态
function updateNavbar() {
    const user = getCurrentUser();
    const isLoggedIn = !!user;
    
    const authLinks = document.querySelector('.auth-links');
    const userDropdown = document.querySelector('.user-dropdown');
    const mobileNav = document.getElementById('mobile-nav');
    
    const root = getRootPath();
    
    if (isLoggedIn) {
        if (authLinks) authLinks.style.display = 'none';
        if (userDropdown) {
            userDropdown.style.display = 'block';
            const userInfo = userDropdown.querySelector('.user-info span');
            const userAvatar = userDropdown.querySelector('.user-avatar');
            if (userInfo) userInfo.textContent = user.username;
            if (userAvatar) userAvatar.textContent = user.username.charAt(0).toUpperCase();
        }
        if (mobileNav) {
            mobileNav.innerHTML = mobileNav.innerHTML.replace(
                /<a href="[^"]*login.html"[^>]*>登录<\/a>/g,
                `<a href="${root}pages/user/member-index.html" class="mobile-nav-link">会员中心</a>`
            ).replace(
                /<a href="[^"]*register.html"[^>]*>注册<\/a>/g,
                `<a href="javascript:void(0)" class="mobile-nav-link" onclick="handleLogout()">退出登录</a>`
            );
        }
    } else {
        if (authLinks) authLinks.style.display = 'flex';
        if (userDropdown) userDropdown.style.display = 'none';
        if (mobileNav) {
            mobileNav.innerHTML = mobileNav.innerHTML.replace(
                /<a href="[^"]*member-index.html"[^>]*>会员中心<\/a>/g,
                `<a href="${root}pages/user/login.html" class="mobile-nav-link">登录</a>`
            ).replace(
                /<a href="javascript:void\(0\)"[^>]*onclick="handleLogout\(\)"[^>]*>退出登录<\/a>/g,
                `<a href="${root}pages/user/register.html" class="mobile-nav-link">注册</a>`
            );
        }
    }
}

// 监听storage事件实现跨标签页同步
window.addEventListener('storage', function(e) {
    if (e.key === 'currentUser' && e.newValue === 'null') {
        updateNavbar();
        if (typeof showToast === 'function') {
            showToast('其他设备已退出登录', 'info');
        }
        
        if (window.location.pathname.includes('/pages/user/') || 
            window.location.pathname.includes('/pages/cart/')) {
            const root = getRootPath();
            window.location.href = `${root}index.html`;
        }
    }
});

// 检查并跳转到登录页
function requireLogin(returnUrl) {
    if (!isLoggedIn()) {
        const currentPath = window.location.pathname;
        const returnTo = returnUrl || encodeURIComponent(currentPath);
        const root = getRootPath();
        window.location.href = `${root}pages/user/login.html?redirect=${returnTo}`;
        return false;
    }
    return true;
}

// ==================== Cart Functions ====================

function getCartKey() {
    const user = getCurrentUser();
    return user ? `cart_${user.id}` : 'cart_guest';
}

// 获取购物车
function getCart() {
    return getData(getCartKey(), []);
}

// 保存购物车
function saveCart(cart) {
    setData(getCartKey(), cart);
}

// 添加到购物车
function addToCart(dish, quantity = 1) {
    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.dishId === dish.id);
    
    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            dishId: dish.id,
            name: dish.name,
            price: dish.price,
            image: dish.image,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    updateCartCount();
    showToast('已添加到购物车', 'success');
}

// 更新购物车数量
function updateCartQuantity(dishId, quantity) {
    const cart = getCart();
    const item = cart.find(i => i.dishId === dishId);
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(dishId);
        } else {
            item.quantity = quantity;
            saveCart(cart);
        }
    }
    updateCartCount();
}

// 从购物车删除
function removeFromCart(dishId) {
    const cart = getCart();
    const newCart = cart.filter(item => item.dishId !== dishId);
    saveCart(newCart);
    updateCartCount();
}

// 清空购物车
function clearCart() {
    saveCart([]);
    updateCartCount();
}

// 获取购物车总价
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// 获取购物车商品数量
function getCartCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// 更新购物车图标上的数字
function updateCartCount() {
    const count = getCartCount();
    const cartBadge = document.querySelector('.cart-count');
    if (cartBadge) {
        cartBadge.textContent = count;
        cartBadge.style.display = count > 0 ? 'flex' : 'none';
    }
}

// ==================== Favorites Functions ====================

function getFavoritesKey() {
    const user = getCurrentUser();
    return user ? `favorites_${user.id}` : null;
}

// 获取收藏列表
function getFavorites() {
    const key = getFavoritesKey();
    return key ? getData(key, []) : [];
}

// 检查是否收藏
function isFavorite(dishId) {
    const favorites = getFavorites();
    return favorites.includes(dishId);
}

// 切换收藏
function toggleFavorite(dishId) {
    if (!requireLogin()) return;
    
    const key = getFavoritesKey();
    let favorites = getFavorites();
    
    if (isFavorite(dishId)) {
        favorites = favorites.filter(id => id !== dishId);
        showToast('已取消收藏', 'info');
    } else {
        favorites.push(dishId);
        showToast('已添加到收藏', 'success');
    }
    
    setData(key, favorites);
}

// ==================== History Functions ====================

function getHistoryKey() {
    const user = getCurrentUser();
    return user ? `history_${user.id}` : null;
}

// 添加浏览历史
function addToHistory(dishId) {
    if (!isLoggedIn()) return;
    
    const key = getHistoryKey();
    let history = getData(key, []);
    
    history = history.filter(id => id !== dishId);
    history.unshift(dishId);
    
    if (history.length > 50) {
        history = history.slice(0, 50);
    }
    
    setData(key, history);
}

// 获取浏览历史
function getHistory() {
    const key = getHistoryKey();
    return key ? getData(key, []) : [];
}

// 清空浏览历史
function clearHistory() {
    const key = getHistoryKey();
    setData(key, []);
    showToast('浏览历史已清空', 'success');
}

// ==================== Address Functions ====================

function getAddressKey() {
    const user = getCurrentUser();
    return user ? `addresses_${user.id}` : null;
}

// 获取地址列表
function getAddresses() {
    const key = getAddressKey();
    return key ? getData(key, []) : [];
}

// 添加地址
function addAddress(address) {
    const key = getAddressKey();
    if (!key) return;
    
    const addresses = getAddresses();
    address.id = generateId();
    address.isDefault = addresses.length === 0;
    
    addresses.push(address);
    setData(key, addresses);
    showToast('地址添加成功', 'success');
}

// 更新地址
function updateAddress(addressId, addressData) {
    const key = getAddressKey();
    if (!key) return;
    
    const addresses = getAddresses();
    const index = addresses.findIndex(a => a.id === addressId);
    
    if (index > -1) {
        addresses[index] = { ...addresses[index], ...addressData };
        setData(key, addresses);
        showToast('地址更新成功', 'success');
    }
}

// 删除地址
function deleteAddress(addressId) {
    const key = getAddressKey();
    if (!key) return;
    
    let addresses = getAddresses();
    const deletedAddr = addresses.find(a => a.id === addressId);
    addresses = addresses.filter(a => a.id !== addressId);
    
    if (deletedAddr && deletedAddr.isDefault && addresses.length > 0) {
        addresses[0].isDefault = true;
    }
    
    setData(key, addresses);
    showToast('地址已删除', 'success');
}

// 设置默认地址
function setDefaultAddress(addressId) {
    const key = getAddressKey();
    if (!key) return;
    
    const addresses = getAddresses();
    addresses.forEach(a => {
        a.isDefault = a.id === addressId;
    });
    setData(key, addresses);
    showToast('默认地址已设置', 'success');
}

// ==================== Order Functions ====================

function getOrderKey() {
    const user = getCurrentUser();
    return user ? `orders_${user.id}` : null;
}

// 获取订单列表
function getOrders() {
    const key = getOrderKey();
    return key ? getData(key, []) : [];
}

// 创建订单
function createOrder(address, items, totalPrice) {
    const key = getOrderKey();
    if (!key) return null;
    
    const orders = getOrders();
    const order = {
        id: generateId(),
        orderNo: 'ORD' + Date.now(),
        userId: getCurrentUser().id,
        items: items,
        totalPrice: totalPrice,
        address: address,
        status: 'pending',
        createTime: formatDate(new Date()),
        payTime: null
    };
    
    orders.unshift(order);
    setData(key, orders);
    clearCart();
    
    return order;
}

// 获取订单状态文本
function getOrderStatusText(status) {
    const statusMap = {
        pending: '待确认',
        confirmed: '已确认',
        delivering: '配送中',
        completed: '已完成'
    };
    return statusMap[status] || '未知';
}

// ==================== Comments Functions ====================

function getCommentsKey() {
    const user = getCurrentUser();
    return user ? `comments_${user.id}` : null;
}

// 获取评论列表
function getComments() {
    const key = getCommentsKey();
    return key ? getData(key, []) : [];
}

// 添加评论
function addComment(comment) {
    const key = getCommentsKey();
    if (!key) return;
    
    const comments = getComments();
    comment.id = generateId();
    comment.createTime = formatDate(new Date());
    comments.unshift(comment);
    setData(key, comments);
    showToast('评论发布成功', 'success');
}

// 删除评论
function deleteComment(commentId) {
    const key = getCommentsKey();
    if (!key) return;
    
    const comments = getComments().filter(c => c.id !== commentId);
    setData(key, comments);
    showToast('评论已删除', 'success');
}

// ==================== Feedback Functions ====================

// 保存反馈
function saveFeedback(feedback) {
    const feedbacks = getData('feedbacks', []);
    feedback.id = generateId();
    feedback.createTime = formatDate(new Date());
    feedbacks.push(feedback);
    setData('feedbacks', feedbacks);
    showToast('感谢您的反馈，我们会认真处理！', 'success');
}

// ==================== Common Functions ====================

// 获取项目根路径
function getRootPath() {
    const path = window.location.pathname;
    const depth = path.split('/').filter(p => p && !p.endsWith('.html')).length;
    return '../'.repeat(depth) || './';
}

// 跳转到指定页面
function redirectTo(url) {
    window.location.href = url;
}

// 添加收藏
function addFavorite(dishId) {
    if (!isLoggedIn()) return;
    
    const key = getFavoritesKey();
    let favorites = getFavorites();
    
    if (!favorites.includes(dishId)) {
        favorites.push(dishId);
        setData(key, favorites);
    }
}

// 取消收藏
function removeFavorite(dishId) {
    if (!isLoggedIn()) return;
    
    const key = getFavoritesKey();
    let favorites = getFavorites();
    
    if (favorites.includes(dishId)) {
        favorites = favorites.filter(id => id !== dishId);
        setData(key, favorites);
    }
}

// 更新购物车徽章（兼容新页面）
function updateCartBadge() {
    updateCartCount();
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initTestUsers();
    initMockData();
    updateCartCount();
});
