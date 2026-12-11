// 公共函数 - 外卖点餐系统

// localStorage操作
function setData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getData(key, defaultValue = null) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
}

function removeData(key) {
    localStorage.removeItem(key);
}

// 获取当前用户
function getCurrentUser() {
    return getData('currentUser', null);
}

// 检查登录状态
function requireLogin() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// 获取收藏列表
function getFavorites() {
    const user = getCurrentUser();
    if (!user) return [];
    return getData('favorites_' + user.id, []);
}

// 添加收藏
function addFavorite(dish) {
    const user = getCurrentUser();
    if (!user) {
        showToast('请先登录', 'error');
        return false;
    }
    
    let favorites = getFavorites();
    
    // 检查是否已收藏
    if (favorites.some(f => f.dishId === dish.dishId)) {
        showToast('该菜品已收藏', 'error');
        return false;
    }
    
    favorites.unshift(dish);
    setData('favorites_' + user.id, favorites);
    showToast('收藏成功', 'success');
    return true;
}

// 取消收藏
function removeFavorite(dishId) {
    const user = getCurrentUser();
    if (!user) return false;
    
    let favorites = getFavorites();
    const index = favorites.findIndex(f => f.dishId === dishId);
    
    if (index !== -1) {
        favorites.splice(index, 1);
        setData('favorites_' + user.id, favorites);
        showToast('已取消收藏', 'success');
        return true;
    }
    
    return false;
}

// 检查是否已收藏
function isFavorite(dishId) {
    const user = getCurrentUser();
    if (!user) return false;
    
    const favorites = getFavorites();
    return favorites.some(f => f.dishId === dishId);
}

// 登录函数
function login(usernameOrPhone, password) {
    let users = getData('users', []);
    
    const user = users.find(u => 
        (u.username === usernameOrPhone || u.phone === usernameOrPhone) && u.password === password
    );
    
    if (user) {
        const { password: _, ...userInfo } = user;
        setCurrentUser(userInfo);
        return { success: true, user: userInfo };
    }
    
    // 自动注册新用户
    const newUser = {
        id: 'user_' + Date.now(),
        username: usernameOrPhone,
        phone: /^1[3-9]\d{9}$/.test(usernameOrPhone) ? usernameOrPhone : null,
        password: password,
        avatar: null,
        createTime: new Date().toISOString()
    };
    
    users.push(newUser);
    setData('users', users);
    
    const { password: pw, ...userInfo } = newUser;
    setCurrentUser(userInfo);
    
    return { success: true, user: userInfo };
}

// 设置当前用户
function setCurrentUser(user) {
    setData('currentUser', user);
}

// 退出登录
function logout() {
    removeData('currentUser');
    sessionStorage.removeItem('currentUser');
}

// 渲染导航栏
function renderHeader(activePage) {
    const user = getCurrentUser();
    const isLoggedIn = !!user;
    
    let userSection = `
        <a href="login.html" class="user-btn">
            <i class="fa fa-user"></i>
            <span>登录/注册</span>
        </a>
    `;
    
    if (isLoggedIn) {
        userSection = `
            <div class="user-dropdown" id="user-dropdown">
                <div class="user-info" onclick="toggleUserMenu()">
                    <div class="user-avatar">${user.username.charAt(0).toUpperCase()}</div>
                    <span>${user.username}</span>
                    <i class="fa fa-caret-down"></i>
                </div>
                <div class="dropdown-menu" id="dropdown-menu">
                    <a href="member.html" class="dropdown-item">
                        <i class="fa fa-user"></i> 会员中心
                    </a>
                    <a href="order-list.html" class="dropdown-item">
                        <i class="fa fa-list"></i> 我的订单
                    </a>
                    <hr style="margin: 5px 0; border: none; border-top: 1px solid #eee;">
                    <a href="javascript:void(0)" class="dropdown-item logout-btn" onclick="handleLogout()">
                        <i class="fa fa-sign-out"></i> 退出登录
                    </a>
                </div>
            </div>
        `;
    }
    
    const html = `
        <header class="header">
            <div class="nav-container">
                <a href="index.html" class="logo">
                    <i class="fa fa-utensils"></i>
                    <span>美味餐厅</span>
                </a>
                <nav class="nav-menu">
                    <a href="index.html" class="nav-item ${activePage === 'home' ? 'active' : ''}">首页</a>
                    <a href="dish-list.html" class="nav-item ${activePage === 'menu' ? 'active' : ''}">菜品大全</a>
                    <a href="shopping-cart.html" class="nav-item ${activePage === 'cart' ? 'active' : ''}">购物车</a>
                    <a href="member.html" class="nav-item ${activePage === 'user' ? 'active' : ''}">会员中心</a>
                </nav>
                <div class="nav-right">
                    <a href="shopping-cart.html" class="cart-btn">
                        <i class="fa fa-shopping-cart"></i>
                        <span class="cart-badge" id="cart-badge"></span>
                    </a>
                    ${userSection}
                </div>
            </div>
        </header>
    `;
    
    document.write(html);
    setTimeout(updateCartBadge, 100);
}

// 渲染底部
function renderFooter() {
    const html = `
        <footer class="footer">
            <div class="footer-grid">
                <div class="footer-col">
                    <h3>关于我们</h3>
                    <p>美味餐厅创立于2010年，始终秉持着"用心烹饪，用爱服务"的理念，为顾客提供最优质的美食。</p>
                </div>
                <div class="footer-col">
                    <h3>快速链接</h3>
                    <a href="index.html">首页</a>
                    <a href="dish-list.html">菜品大全</a>
                    <a href="member.html">会员中心</a>
                </div>
                <div class="footer-col">
                    <h3>联系方式</h3>
                    <p>电话：400-888-8888</p>
                    <p>邮箱：service@delicious.com</p>
                    <p>营业：10:00 - 22:00</p>
                </div>
                <div class="footer-col">
                    <h3>餐厅地址</h3>
                    <p>上海市浦东新区</p>
                    <p>美食街88号</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 美味餐厅 版权所有</p>
            </div>
        </footer>
    `;
    
    document.write(html);
}

// 更新购物车徽章
function updateCartBadge() {
    const count = getData('cart', []).reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

// 处理退出登录
function handleLogout() {
    if (!confirm('确定要退出登录吗？')) return;
    logout();
    setTimeout(() => { window.location.href = 'index.html'; }, 500);
}

// 切换用户菜单
function toggleUserMenu() {
    const menu = document.getElementById('dropdown-menu');
    if (menu) menu.classList.toggle('show');
}

// Toast提示
function showToast(message, type) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = 'toast ' + type + ' show';
    setTimeout(() => { toast.classList.remove('show'); }, 2500);
}

// 初始化测试用户
function initTestUsers() {
    let users = getData('users', []);
    if (!users.some(u => u.username === 'user123')) {
        users.push({
            id: 'user_test',
            username: 'user123',
            phone: '13800138000',
            password: '123456',
            avatar: null,
            createTime: new Date().toISOString()
        });
        setData('users', users);
    }
}

// 关闭下拉菜单
document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('user-dropdown');
    const menu = document.getElementById('dropdown-menu');
    if (dropdown && menu && !dropdown.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// 存储变化监听
window.addEventListener('storage', function(e) {
    if (e.key === 'currentUser') {
        window.location.reload();
    }
});

// ============ 地址管理相关函数 ============

// 获取用户的所有地址
function getUserAddresses() {
    const user = getCurrentUser();
    const addresses = getData('addresses', []);
    
    if (user) {
        return addresses.filter(a => a.userId === user.id);
    }
    return addresses.filter(a => !a.userId);
}

// 获取默认地址
function getDefaultAddress() {
    const addresses = getUserAddresses();
    return addresses.find(a => a.isDefault) || addresses[0] || null;
}

// 添加地址
function addAddress(addressData) {
    const user = getCurrentUser();
    const addresses = getData('addresses', []);
    
    const newAddress = {
        id: 'addr_' + Date.now(),
        userId: user ? user.id : null,
        name: addressData.name,
        phone: addressData.phone,
        province: addressData.province || '',
        city: addressData.city || '',
        district: addressData.district || '',
        address: addressData.address,
        fullAddress: addressData.fullAddress || addressData.address,
        isDefault: addresses.length === 0 ? true : addressData.isDefault,
        createTime: new Date().toISOString()
    };
    
    if (newAddress.isDefault && user) {
        addresses.forEach(a => {
            if (a.userId === user.id) {
                a.isDefault = false;
            }
        });
    }
    
    addresses.push(newAddress);
    setData('addresses', addresses);
    return newAddress;
}

// 更新地址
function updateAddress(id, addressData) {
    const addresses = getData('addresses', []);
    const user = getCurrentUser();
    const index = addresses.findIndex(a => a.id === id);
    
    if (index === -1) return null;
    
    if (addressData.isDefault && user) {
        addresses.forEach(a => {
            if (a.userId === user.id) {
                a.isDefault = false;
            }
        });
    }
    
    addresses[index] = {
        ...addresses[index],
        name: addressData.name,
        phone: addressData.phone,
        province: addressData.province || addresses[index].province || '',
        city: addressData.city || addresses[index].city || '',
        district: addressData.district || addresses[index].district || '',
        address: addressData.address,
        fullAddress: addressData.fullAddress || addressData.address,
        isDefault: addressData.isDefault,
        updateTime: new Date().toISOString()
    };
    
    setData('addresses', addresses);
    return addresses[index];
}

// 删除地址
function removeAddress(id) {
    const addresses = getData('addresses', []);
    const newAddresses = addresses.filter(a => a.id !== id);
    
    const deletedAddress = addresses.find(a => a.id === id);
    if (deletedAddress && deletedAddress.isDefault && newAddresses.length > 0) {
        const user = getCurrentUser();
        const userAddresses = user ? newAddresses.filter(a => a.userId === user.id) : newAddresses.filter(a => !a.userId);
        if (userAddresses.length > 0) {
            const firstAddressIndex = newAddresses.findIndex(a => a.id === userAddresses[0].id);
            newAddresses[firstAddressIndex].isDefault = true;
        }
    }
    
    setData('addresses', newAddresses);
    return newAddresses;
}

// 设置默认地址
function setDefaultAddress(id) {
    const addresses = getData('addresses', []);
    const user = getCurrentUser();
    
    addresses.forEach(a => {
        if (user && a.userId === user.id) {
            a.isDefault = (a.id === id);
        } else if (!user) {
            a.isDefault = (a.id === id);
        }
    });
    
    setData('addresses', addresses);
}

// ============ 订单相关函数 ============

// 获取所有订单（不区分用户，用于展示示例）
function getAllOrders() {
    return getData('orders', []);
}

// 获取用户订单（基于用户ID过滤，但包含公共订单）
function getUserOrders() {
    const user = getCurrentUser();
    const orders = getData('orders', []);
    
    if (user) {
        return orders.filter(o => !o.userId || o.userId === user.id);
    }
    return orders;
}

// 获取订单详情
function getOrderDetail(orderId) {
    const orders = getData('orders', []);
    return orders.find(o => o.id === orderId);
}

// 更新订单状态
function updateOrderStatus(orderId, status) {
    const orders = getData('orders', []);
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index !== -1) {
        orders[index].status = status;
        orders[index].updateTime = new Date().toISOString();
        setData('orders', orders);
        return orders[index];
    }
    return null;
}

// 生成唯一订单号
function generateOrderNo() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
    return `ORD${year}${month}${day}${hours}${minutes}${seconds}${random}`;
}

// 初始化示例地址
function initSampleAddress() {
    const addresses = getData('addresses', []);
    if (addresses.length === 0) {
        addAddress({
            name: '张三',
            phone: '138****8888',
            province: '上海市',
            city: '市辖区',
            district: '浦东新区',
            address: '美食街88号美味餐厅',
            fullAddress: '上海市市辖区浦东新区美食街88号美味餐厅',
            isDefault: true
        });
    }
}
