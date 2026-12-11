# 在线外卖点餐系统 - 技术架构文档

## 1. 架构设计

### 1.1 系统架构

```mermaid
graph TB
    subgraph 前端层
        UI[用户界面层<br/>HTML5 + CSS3 + JavaScript]
    end
    
    subgraph 业务逻辑层
        Components[公共组件<br/>导航栏 + Footer]
        Pages[页面逻辑<br/>21个页面]
        Utils[工具函数<br/>数据处理]
    end
    
    subgraph 数据层
        LocalStorage[localStorage<br/>本地持久化存储]
        MockData[模拟数据<br/>菜品 + 公告 + 厨师]
    end
    
    UI --> Components
    UI --> Pages
    Pages --> Utils
    Utils --> LocalStorage
    Utils --> MockData
    Components --> Utils
```

### 1.2 模块关系

```mermaid
graph LR
    A[data.js] -->|提供数据| B[utils.js]
    B -->|提供工具函数| C[components.js]
    C -->|提供公共组件| D[所有页面]
    D -->|用户交互| B
```

---

## 2. 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| HTML5 | ES5 | 页面结构 |
| CSS3 | - | 样式与布局 |
| JavaScript | ES6+ | 交互逻辑 |
| localStorage | - | 数据持久化 |
| Font Awesome | 5.15.4 | 图标库 |
| Google Fonts | - | 字体 |

---

## 3. 文件结构

```
d:\Trae 外卖点餐系统\
├── index.html                          # 首页入口
├── pages/                              # 页面目录
│   ├── home/                           # 首页相关
│   ├── menu/                           # 菜品模块
│   │   ├── dish-list.html             # 菜品列表页
│   │   └── dish-detail.html           # 菜品详情页
│   ├── cart/                           # 购物车模块
│   │   ├── shopping-cart.html         # 购物车页
│   │   └── checkout.html              # 结算页
│   ├── user/                           # 会员模块
│   │   ├── register.html             # 注册页
│   │   ├── login.html                # 登录页
│   │   ├── member-index.html         # 会员中心
│   │   ├── order-list.html           # 订单列表
│   │   ├── address-manage.html       # 地址管理
│   │   ├── history.html              # 浏览历史
│   │   ├── favorites.html            # 收藏管理
│   │   ├── comments.html             # 评论记录
│   │   ├── profile.html             # 个人信息
│   │   └── password.html            # 密码修改
│   ├── chef/                          # 厨师团队
│   │   └── chef-list.html
│   ├── environment/                   # 餐厅环境
│   │   └── environment.html
│   ├── announcement/                   # 公告模块
│   │   ├── announcement-list.html
│   │   └── announcement-detail.html
│   ├── feedback/                       # 留言反馈
│   │   └── feedback.html
│   └── about/                          # 关于我们
│       └── about.html
├── css/                               # 样式目录
│   └── style.css                      # 全局样式
├── js/                                # 脚本目录
│   ├── data.js                        # 模拟数据
│   ├── utils.js                       # 工具函数
│   └── components.js                  # 公共组件
└── assets/
    └── images/                        # 图片资源
```

---

## 4. 数据模型

### 4.1 数据实体关系

```mermaid
erDiagram
    User ||--o{ Order : places
    User ||--o{ Address : has
    User ||--o{ Favorite : has
    User ||--o{ Comment : writes
    User ||--o{ History : views
    Order ||--o{ OrderItem : contains
    Dish ||--o{ OrderItem : in
    Dish ||--o{ Favorite : in
    Dish ||--o{ Comment : has
    Dish ||--o{ History : in
```

### 4.2 数据模型定义

#### 4.2.1 用户信息 (User)

```javascript
{
    id: String,           // 用户ID
    username: String,     // 用户名
    phone: String,        // 手机号
    password: String,    // 密码（加密存储）
    avatar: String,      // 头像URL
    createTime: String   // 注册时间
}
```

#### 4.2.2 菜品信息 (Dish)

```javascript
{
    id: String,           // 菜品ID
    name: String,         // 菜品名称
    category: String,     // 分类（招牌推荐/热门主食/精美小炒/汤品饮品）
    price: Number,        // 价格
    originalPrice: Number, // 原价
    image: String,       // 图片URL
    description: String, // 详细介绍
    rating: Number,      // 评分
    sales: Number,        // 销量
    tags: Array          // 标签
}
```

#### 4.2.3 购物车项 (CartItem)

```javascript
{
    dishId: String,       // 菜品ID
    name: String,         // 菜品名称
    price: Number,        // 单价
    quantity: Number,     // 数量
    image: String        // 图片
}
```

#### 4.2.4 订单 (Order)

```javascript
{
    id: String,           // 订单ID
    orderNo: String,     // 订单号
    userId: String,       // 用户ID
    items: Array,         // 订单商品
    totalPrice: Number,   // 总价
    address: Object,      // 收货地址
    status: String,       // 订单状态
    createTime: String,   // 下单时间
    payTime: String       // 支付时间
}
```

#### 4.2.5 地址 (Address)

```javascript
{
    id: String,           // 地址ID
    userId: String,       // 用户ID
    name: String,         // 收货人
    phone: String,        // 联系电话
    province: String,     // 省份
    city: String,         // 城市
    district: String,     // 区县
    detail: String,       // 详细地址
    isDefault: Boolean    // 是否默认
}
```

#### 4.2.6 公告 (Announcement)

```javascript
{
    id: String,           // 公告ID
    title: String,        // 标题
    content: String,      // 内容
    createTime: String,   // 发布时间
    author: String        // 发布人
}
```

#### 4.2.7 厨师 (Chef)

```javascript
{
    id: String,           // 厨师ID
    name: String,         // 姓名
    title: String,        // 职称
    avatar: String,       // 头像
    specialty: String,    // 擅长菜品
    experience: String,   // 从业经验
    description: String   // 个人介绍
}
```

---

## 5. localStorage 数据键

| 键名 | 数据类型 | 说明 |
|------|----------|------|
| users | Array | 所有注册用户 |
| currentUser | Object | 当前登录用户 |
| cart_{userId} | Array | 用户购物车 |
| orders_{userId} | Array | 用户订单 |
| addresses_{userId} | Array | 用户地址 |
| favorites_{userId} | Array | 用户收藏 |
| history_{userId} | Array | 浏览历史 |
| comments_{userId} | Array | 用户评论 |
| announcements | Array | 系统公告 |
| dishes | Array | 菜品数据 |
| chefs | Array | 厨师数据 |

---

## 6. 核心工具函数 (utils.js)

### 6.1 认证相关

```javascript
// 检查登录状态
function isLoggedIn()

// 获取当前用户
function getCurrentUser()

// 用户登录
function login(phone, password)

// 用户注册
function register(userData)

// 用户登出
function logout()

// 跳转到登录页（如果未登录）
function requireLogin(returnUrl)
```

### 6.2 购物车相关

```javascript
// 获取购物车
function getCart()

// 添加到购物车
function addToCart(dish, quantity)

// 更新数量
function updateCartQuantity(dishId, quantity)

// 删除商品
function removeFromCart(dishId)

// 清空购物车
function clearCart()

// 计算总价
function getCartTotal()
```

### 6.3 数据存取

```javascript
// 存储数据
function setData(key, value)

// 获取数据
function getData(key)

// 初始化数据
function initData()
```

### 6.4 工具函数

```javascript
// 生成唯一ID
function generateId()

// 格式化日期
function formatDate(date)

// 显示提示
function showToast(message, type)

// 表单验证
function validateForm(formData, rules)

// 页面跳转
function redirectTo(url)
```

---

## 7. 公共组件 (components.js)

### 7.1 导航栏组件

```javascript
// 渲染导航栏
function renderHeader(activePage)

// 功能：
// - Logo + 站点名称
// - 导航链接（首页、菜品大全、厨师团队、环境展示、公告列表、留言反馈、关于我们）
// - 用户区域（未登录显示登录/注册，已登录显示用户信息和购物车图标）
// - 移动端汉堡菜单
// - 自动高亮当前页面
```

### 7.2 页脚组件

```javascript
// 渲染页脚
function renderFooter()

// 内容：
// - 版权信息
// - 快速链接
// - 联系方式
```

---

## 8. 样式规范 (style.css)

### 8.1 CSS变量

```css
:root {
    --primary-color: #FF6B35;
    --secondary-color: #2C3E50;
    --accent-color: #27AE60;
    --background-color: #FAFAFA;
    --text-color: #333333;
    --light-bg: #FFF5F0;
    --border-color: #E0E0E0;
    --shadow: 0 2px 8px rgba(0,0,0,0.1);
    --transition: all 0.3s ease;
}
```

### 8.2 布局类

```css
.container { max-width: 1200px; margin: 0 auto; }
.flex { display: flex; }
.grid { display: grid; }
.card { background: white; border-radius: 8px; box-shadow: var(--shadow); }
```

### 8.3 响应式断点

```css
@media (max-width: 1200px) { /* 桌面端 */ }
@media (max-width: 768px) { /* 平板端 */ }
@media (max-width: 480px) { /* 移动端 */ }
```

---

## 9. 页面路由逻辑

### 9.1 路由定义

| 页面 | 路径 | 需要登录 | 高亮导航 |
|------|------|----------|----------|
| 首页 | index.html | 否 | 首页 |
| 菜品列表 | pages/menu/dish-list.html | 否 | 菜品大全 |
| 菜品详情 | pages/menu/dish-detail.html | 否 | 菜品大全 |
| 注册 | pages/user/register.html | 否 | - |
| 登录 | pages/user/login.html | 否 | - |
| 购物车 | pages/cart/shopping-cart.html | 是 | - |
| 结算 | pages/cart/checkout.html | 是 | - |
| 会员中心 | pages/user/member-index.html | 是 | 会员中心 |
| 订单列表 | pages/user/order-list.html | 是 | 会员中心 |
| 地址管理 | pages/user/address-manage.html | 是 | 会员中心 |
| 浏览历史 | pages/user/history.html | 是 | 会员中心 |
| 收藏 | pages/user/favorites.html | 是 | 会员中心 |
| 评论 | pages/user/comments.html | 是 | 会员中心 |
| 个人信息 | pages/user/profile.html | 是 | 会员中心 |
| 密码修改 | pages/user/password.html | 是 | 会员中心 |
| 厨师团队 | pages/chef/chef-list.html | 否 | 厨师团队 |
| 餐厅环境 | pages/environment/environment.html | 否 | 环境展示 |
| 公告列表 | pages/announcement/announcement-list.html | 否 | 公告列表 |
| 公告详情 | pages/announcement/announcement-detail.html | 否 | 公告列表 |
| 留言反馈 | pages/feedback/feedback.html | 否 | 留言反馈 |
| 关于我们 | pages/about/about.html | 否 | 关于我们 |

### 9.2 登录拦截流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant Page as 页面
    participant Utils as utils.js
    
    User->>Page: 访问需要登录的页面
    Page->>Utils: requireLogin()
    Utils->>Utils: 检查currentUser
    alt 未登录
        Utils->>User: 跳转登录页
        User->>Page: 登录成功后返回
    else 已登录
        Utils->>Page: 允许访问
    end
```

---

## 10. 性能优化

### 10.1 资源优化

- 图片懒加载
- CSS/JS 文件压缩
- 使用CDN加载外部资源

### 10.2 缓存策略

- localStorage 数据缓存
- 模拟数据预加载

### 10.3 代码优化

- 模块化开发
- 函数复用
- 事件委托

---

## 11. 浏览器兼容

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- 移动端浏览器（iOS Safari、Android Chrome）

---

## 12. 开发约定

### 12.1 命名规范

- HTML/CSS：kebab-case（如：`dish-list.html`、`card-wrapper`）
- JavaScript：camelCase（如：`getCurrentUser`、`addToCart`）
- localStorage键：snake_case（如：`current_user`、`cart_items`）

### 12.2 代码规范

- 使用语义化HTML标签
- CSS使用BEM命名或原子化类名
- JavaScript使用ES6+语法
- 所有交互添加用户反馈

### 12.3 注释规范

- 函数头部注释说明功能
- 复杂逻辑添加行内注释
- 中文注释
