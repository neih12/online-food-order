/**
 * 外卖点餐系统 - 菜品数据配置文件
 * 图片文件需放在 assets/images/dishes/ 目录下
 */

const dishes = [
    {
        id: 1,
        name: "招牌红烧肉",
        nameEn: "braised-pork",
        price: 58,
        sales: 1280,
        category: "热销",
        categoryKey: "hot",
        imagePath: "assets/images/dishes/braised-pork.jpeg",
        fallbackImage: "assets/images/dishes/braised-pork.jpeg",
        description: "肥而不腻，入口即化"
    },
    {
        id: 2,
        name: "酸菜鱼",
        nameEn: "suancai-fish",
        price: 68,
        sales: 980,
        category: "热销",
        categoryKey: "hot",
        imagePath: "assets/images/dishes/suancai-fish.png",
        fallbackImage: "assets/images/dishes/suancai-fish.png",
        description: "酸爽开胃，鱼肉嫩滑"
    },
    {
        id: 3,
        name: "宫保鸡丁",
        nameEn: "kungpao-chicken",
        price: 32,
        sales: 856,
        category: "热销",
        categoryKey: "hot",
        imagePath: "assets/images/dishes/kungpao-chicken.png",
        fallbackImage: "assets/images/dishes/kungpao-chicken.png",
        description: "麻辣鲜香，花生酥脆"
    },
    {
        id: 4,
        name: "糖醋排骨",
        nameEn: "sweet-sour-ribs",
        price: 45,
        sales: 723,
        category: "热销",
        categoryKey: "hot",
        imagePath: "assets/images/dishes/sweet-sour-ribs.jpg",
        fallbackImage: "assets/images/dishes/sweet-sour-ribs.jpg",
        description: "外酥里嫩，酸甜可口"
    },
    {
        id: 5,
        name: "番茄炒蛋",
        nameEn: "tomato-egg",
        price: 22,
        sales: 1120,
        category: "主食",
        categoryKey: "main",
        imagePath: "assets/images/dishes/tomato-egg.jpg",
        fallbackImage: "assets/images/dishes/tomato-egg.jpg",
        description: "家常美味，营养丰富"
    },
    {
        id: 6,
        name: "米饭",
        nameEn: "rice",
        price: 3,
        sales: 3200,
        category: "主食",
        categoryKey: "main",
        imagePath: "assets/images/dishes/rice.png",
        fallbackImage: "assets/images/dishes/rice.png",
        description: "粒粒饱满，口感软糯"
    },
    {
        id: 7,
        name: "炒饭",
        nameEn: "fried-rice",
        price: 28,
        sales: 680,
        category: "主食",
        categoryKey: "main",
        imagePath: "assets/images/dishes/fried-rice.png",
        fallbackImage: "assets/images/dishes/fried-rice.png",
        description: "粒粒分明，香气四溢"
    },
    {
        id: 8,
        name: "炒面",
        nameEn: "chow-mein",
        price: 32,
        sales: 567,
        category: "主食",
        categoryKey: "main",
        imagePath: "assets/images/dishes/chow-mein.png",
        fallbackImage: "assets/images/dishes/chow-mein.png",
        description: "筋道爽滑，配菜丰富"
    },
    {
        id: 9,
        name: "春卷",
        nameEn: "spring-roll",
        price: 18,
        sales: 432,
        category: "小食",
        categoryKey: "snack",
        imagePath: "assets/images/dishes/spring-roll.png",
        fallbackImage: "assets/images/dishes/spring-roll.png",
        description: "香脆可口，内馅丰富"
    },
    {
        id: 10,
        name: "炸鸡翅",
        nameEn: "chicken-wings",
        price: 25,
        sales: 1560,
        category: "小食",
        categoryKey: "snack",
        imagePath: "assets/images/dishes/chicken-wings.png",
        fallbackImage: "assets/images/dishes/chicken-wings.png",
        description: "外酥里嫩，金黄诱人"
    },
    {
        id: 11,
        name: "薯条",
        nameEn: "french-fries",
        price: 15,
        sales: 2340,
        category: "小食",
        categoryKey: "snack",
        imagePath: "assets/images/dishes/french-fries.png",
        fallbackImage: "assets/images/dishes/french-fries.png",
        description: "金黄酥脆，配上番茄酱"
    },
    {
        id: 12,
        name: "炸鸡块",
        nameEn: "chicken-nuggets",
        price: 20,
        sales: 980,
        category: "小食",
        categoryKey: "snack",
        imagePath: "assets/images/dishes/chicken-nuggets.png",
        fallbackImage: "assets/images/dishes/chicken-nuggets.png",
        description: "鲜嫩多汁，外酥里嫩"
    },
    {
        id: 13,
        name: "可乐",
        nameEn: "cola",
        price: 8,
        sales: 2890,
        category: "饮品",
        categoryKey: "drink",
        imagePath: "assets/images/dishes/cola.png",
        fallbackImage: "assets/images/dishes/cola.png",
        description: "经典口味，冰爽解渴"
    },
    {
        id: 14,
        name: "雪碧",
        nameEn: "sprite",
        price: 8,
        sales: 2100,
        category: "饮品",
        categoryKey: "drink",
        imagePath: "assets/images/dishes/sprite.png",
        fallbackImage: "assets/images/dishes/sprite.png",
        description: "清爽柠檬味，气泡十足"
    },
    {
        id: 15,
        name: "橙汁",
        nameEn: "orange-juice",
        price: 12,
        sales: 1560,
        category: "饮品",
        categoryKey: "drink",
        imagePath: "assets/images/dishes/orange-juice.png",
        fallbackImage: "assets/images/dishes/orange-juice.png",
        description: "鲜榨橙汁，维生素C满满"
    },
    {
        id: 16,
        name: "珍珠奶茶",
        nameEn: "bubble-tea",
        price: 15,
        sales: 1890,
        category: "饮品",
        categoryKey: "drink",
        imagePath: "assets/images/dishes/bubble-tea.png",
        fallbackImage: "assets/images/dishes/bubble-tea.png",
        description: "Q弹珍珠，浓郁奶香"
    }
];

/**
 * 根据ID获取菜品信息
 * @param {number} id - 菜品ID
 * @returns {object|null} 菜品信息
 */
function getDishById(id) {
    return dishes.find(dish => dish.id === parseInt(id));
}

/**
 * 根据名称获取菜品信息
 * @param {string} name - 菜品名称
 * @returns {object|null} 菜品信息
 */
function getDishByName(name) {
    return dishes.find(dish => dish.name === name);
}

/**
 * 根据分类获取菜品列表
 * @param {string} category - 分类名称或分类Key
 * @returns {array} 菜品列表
 */
function getDishesByCategory(category) {
    if (!category || category === 'all') {
        return dishes;
    }
    return dishes.filter(dish => dish.category === category || dish.categoryKey === category);
}

/**
 * 获取所有菜品
 * @returns {array} 所有菜品列表
 */
function getAllDishes() {
    return dishes;
}

/**
 * 获取所有分类
 * @returns {array} 分类列表
 */
function getCategories() {
    return [
        { key: 'all', name: '全部' },
        { key: 'hot', name: '热销' },
        { key: 'main', name: '主食' },
        { key: 'snack', name: '小食' },
        { key: 'drink', name: '饮品' }
    ];
}

/**
 * 诊断图片路径
 * 在控制台输出当前页面路径和所有菜品图片的完整URL
 */
function diagnoseImagePaths() {
    console.log('========== 菜品图片诊断 ==========');
    console.log('当前页面基准路径:', window.location.href);
    console.log('当前页面协议:', window.location.protocol);
    
    const allDishes = getAllDishes();
    console.log('\n菜品图片检查:');
    
    allDishes.forEach(dish => {
        const img = new Image();
        const fullUrl = new URL(dish.imagePath, window.location.href).href;
        
        img.onload = function() {
            console.log(`✅ [${dish.id}] ${dish.name}: 加载成功`, fullUrl);
        };
        
        img.onerror = function() {
            console.warn(`❌ [${dish.id}] ${dish.name}: 加载失败`, fullUrl);
            console.warn('   尝试备用图片:', new URL(dish.fallbackImage, window.location.href).href);
        };
        
        img.src = fullUrl;
    });
    
    console.log('\n建议操作:');
    console.log('1. 检查图片文件是否存在于 assets/images/dishes/ 目录');
    console.log('2. 确保文件名与 dishes-data.js 中的 imagePath 完全一致');
    console.log('3. 使用浏览器开发者工具检查网络请求详情');
    console.log('========================================\n');
}
