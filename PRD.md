# 在线外卖点餐系统 - 产品需求文档

## 1. 产品概述

一个现代化的在线外卖点餐系统网页应用，为用户提供便捷的菜品浏览、购物车管理、会员服务和订单处理功能。系统采用纯前端实现，使用localStorage进行数据持久化，支持完整的用户购物流程。

**目标用户：** 普通消费者、餐饮商家
**核心价值：** 简化外卖点餐流程，提升用户体验

---

## 2. 核心功能

### 2.1 用户角色

| 角色 | 注册方式 | 核心权限 |
|------|----------|----------|
| 游客 | 无需注册 | 浏览菜品、查看公告、留言反馈 |
| 会员 | 手机号注册 | 完整购物流程、订单管理、个人中心 |

### 2.2 功能模块

1. **首页模块**：顶部导航、轮播横幅、热门推荐菜品展示、底部Footer
2. **菜品模块**：分类筛选、搜索功能、菜品列表、菜品详情、加购功能
3. **购物车模块**：商品列表、数量修改、商品删除、价格计算、结算功能
4. **会员模块**：注册登录、个人信息管理、订单管理、地址管理、收藏管理、评论管理、浏览历史、密码修改
5. **餐厅信息模块**：厨师团队展示、环境相册、公告列表、公告详情
6. **互动模块**：留言反馈表单提交

---

## 3. 页面清单

### 3.1 核心页面

| 页面名称 | 文件路径 | 功能描述 |
|----------|----------|----------|
| 首页 | index.html | 网站入口，导航、轮播、热门推荐 |
| 菜品大全 | pages/menu/dish-list.html | 分类筛选、搜索、菜品卡片列表 |
| 菜品详情 | pages/menu/dish-detail.html | 菜品图片、介绍、价格、规格、加购 |
| 会员注册 | pages/user/register.html | 表单验证、注册提交 |
| 会员登录 | pages/user/login.html | 登录验证、状态存储 |
| 购物车 | pages/cart/shopping-cart.html | 购物车管理、登录拦截 |
| 下单结算 | pages/cart/checkout.html | 地址选择、订单汇总、提交订单 |
| 会员中心 | pages/user/member-index.html | 会员信息、快捷入口 |
| 订单列表 | pages/user/order-list.html | 历史订单、订单状态展示 |
| 地址管理 | pages/user/address-manage.html | 地址增删改、默认设置 |
| 浏览历史 | pages/user/history.html | 浏览记录展示、清空 |
| 收藏管理 | pages/user/favorites.html | 收藏菜品展示、取消收藏 |
| 评论记录 | pages/user/comments.html | 我的评论、删除评论 |
| 个人信息 | pages/user/profile.html | 信息查看与修改 |
| 密码修改 | pages/user/password.html | 原密码验证、新密码修改 |
| 厨师团队 | pages/chef/chef-list.html | 厨师介绍卡片 |
| 餐厅环境 | pages/environment/environment.html | 环境图片画廊 |
| 公告列表 | pages/announcement/announcement-list.html | 公告标题列表 |
| 公告详情 | pages/announcement/announcement-detail.html | 公告完整内容 |
| 留言反馈 | pages/feedback/feedback.html | 留言表单提交 |
| 关于我们 | pages/about/about.html | 餐厅介绍、联系方式 |

---

## 4. 核心流程

### 4.1 用户购物流程

```mermaid
flowchart TD
    A[浏览首页] --> B[查看菜品列表]
    B --> C[点击菜品详情]
    C --> D[选择规格 & 加入购物车]
    D --> E{用户已登录?}
    E -->|否| F[跳转登录页]
    F --> G[登录成功后返回购物车]
    E -->|是| H[购物车页面]
    H --> I[修改商品数量]
    I --> J[结算下单]
    J --> K[选择地址 & 确认订单]
    K --> L[提交订单]
    L --> M[订单完成]
```

### 4.2 会员注册登录流程

```mermaid
flowchart LR
    A[注册页面] -->|填写信息| B{信息验证}
    B -->|通过| C[注册成功]
    B -->|失败| D[提示错误]
    C --> E[跳转登录]
    E --> F[登录验证]
    F -->|通过| G[写入localStorage]
    G --> H[跳转会员中心]
```

---

## 5. 用户界面设计

### 5.1 设计风格

**设计理念：** 现代餐饮风格 - 温暖、专业、简洁

**色彩方案：**
- 主色（Primary）：#FF6B35（活力橙）- 代表美食与活力
- 次要色（Secondary）：#2C3E50（深蓝灰）- 专业稳重
- 强调色（Accent）：#27AE60（翠绿）- 新鲜健康
- 背景色（Background）：#FAFAFA（浅灰白）
- 文字色（Text）：#333333（深灰）
- 辅助色（Light）：#FFF5F0（淡橙背景）

**按钮风格：** 圆角按钮（border-radius: 8px），悬停阴影效果

**字体选择：**
- 标题字体：思源黑体（Source Han Sans CN）
- 正文字体：苹方（PingFang SC）

**布局风格：** 
- 卡片式布局
- 顶部固定导航栏
- 响应式Flex/Grid布局
- 移动端汉堡菜单

### 5.2 页面设计

| 页面 | 模块 | UI元素 |
|------|------|--------|
| 首页 | 导航栏 | 固定顶部，白底阴影，Logo + 导航链接 + 用户头像 |
| 首页 | 轮播横幅 | 全宽图片轮播，自动切换，指示器 |
| 首页 | 热门推荐 | 网格卡片布局，阴影悬浮效果 |
| 菜品列表 | 分类标签 | 横向滚动标签，当前分类高亮 |
| 菜品列表 | 搜索栏 | 圆角输入框，搜索图标 |
| 菜品列表 | 菜品卡片 | 图片 + 名称 + 价格 + 加购按钮 |
| 菜品详情 | 商品展示 | 大图 + 缩略图，规格选择器 |
| 购物车 | 商品列表 | 数量加减按钮，删除功能 |
| 会员中心 | 信息卡片 | 用户头像，昵称，等级 |

---

## 6. 技术实现

### 6.1 技术栈

- **HTML5**：语义化标签
- **CSS3**：Flexbox布局、Grid布局、媒体查询、CSS变量
- **JavaScript**：原生ES6+，模块化开发
- **存储**：localStorage持久化
- **图标**：Font Awesome 5
- **字体**：Google Fonts（Noto Sans SC）

### 6.2 数据结构

所有数据使用localStorage存储，包含：
- 用户信息（users、currentUser）
- 购物车数据（cart）
- 订单数据（orders）
- 地址数据（addresses）
- 收藏数据（favorites）
- 浏览历史（history）
- 评论数据（comments）
- 公告数据（announcements）
- 菜品数据（dishes）
- 厨师数据（chefs）

### 6.3 页面跳转逻辑

- 所有内部链接使用相对路径
- 需要登录的页面自动检查登录状态
- 未登录自动跳转至登录页
- 登录成功后返回来源页面
- 导航栏自动高亮当前页面

---

## 7. 响应式设计

**断点设置：**
- 桌面端：≥ 1200px
- 平板端：768px - 1199px
- 移动端：< 768px

**适配策略：**
- 桌面端：多列网格布局
- 平板端：双列布局
- 移动端：单列布局，底部导航

---

## 8. 交互体验

### 8.1 动画效果

- 页面加载：渐入动画（fadeIn）
- 按钮悬停：缩放 + 阴影
- 卡片悬停：上浮效果
- 添加购物车：飞入动画提示
- 表单提交：loading状态

### 8.2 反馈提示

- 添加购物车成功：Toast提示
- 表单验证失败：红色边框 + 错误信息
- 操作成功：绿色提示
- 加载中：Spinner或骨架屏

---

## 9. 模拟数据

### 9.1 菜品数据

包含10+种菜品，分为以下分类：
- 招牌推荐
- 热门主食
- 精美小炒
- 汤品饮品

### 9.2 公告数据

包含3-5条餐厅公告

### 9.3 厨师数据

包含4-6位厨师信息

---

## 10. 文件结构

```
/project
  /pages
    /home
    /menu
      dish-list.html
      dish-detail.html
    /cart
      shopping-cart.html
      checkout.html
    /user
      register.html
      login.html
      member-index.html
      order-list.html
      address-manage.html
      history.html
      favorites.html
      comments.html
      profile.html
      password.html
    /chef
      chef-list.html
    /environment
      environment.html
    /announcement
      announcement-list.html
      announcement-detail.html
    /feedback
      feedback.html
    /about
      about.html
  /css
    style.css
  /js
    data.js
    utils.js
    components.js
  /assets
    /images
  index.html
```
