/**
 * 外卖点餐系统 - 菜品数据统一管理
 * 确保图片与菜品名称正确对应
 * 采用方案：真实图片 + emoji 兜底
 */

const dishData = [
    {
        id: 'd1',
        name: '招牌红烧肉',
        price: 58,
        sales: 2341,
        category: 'hot',
        image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop',
        emoji: '🥩',
        desc: '选用优质五花肉，传统工艺秘制，肥而不腻'
    },
    {
        id: 'd2',
        name: '酸菜鱼',
        price: 68,
        sales: 1856,
        category: 'hot',
        image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=800&auto=format&fit=crop',
        emoji: '🐟',
        desc: '精选鲜活黑鱼，搭配四川泡酸菜，酸爽开胃'
    },
    {
        id: 'd3',
        name: '宫保鸡丁',
        price: 32,
        sales: 1654,
        category: 'hot',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop',
        emoji: '🍗',
        desc: '经典川菜，配以花生、辣椒，麻辣鲜香'
    },
    {
        id: 'd4',
        name: '糖醋排骨',
        price: 45,
        sales: 1432,
        category: 'hot',
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&auto=format&fit=crop',
        emoji: '🍖',
        desc: '外酥里嫩，酸甜可口，老少皆宜'
    },
    {
        id: 'd5',
        name: '米饭',
        price: 3,
        sales: 5678,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800&auto=format&fit=crop',
        emoji: '🍚',
        desc: '东北优质大米，粒粒饱满'
    },
    {
        id: 'd6',
        name: '炒饭',
        price: 28,
        sales: 2345,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop',
        emoji: '🍚',
        desc: '经典蛋炒饭，粒粒分明'
    },
    {
        id: 'd7',
        name: '炒面',
        price: 32,
        sales: 1876,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop',
        emoji: '🍜',
        desc: '手工拉面，配上新鲜牛肉，筋道爽滑'
    },
    {
        id: 'd8',
        name: '番茄炒蛋',
        price: 22,
        sales: 1432,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&auto=format&fit=crop',
        emoji: '🍳',
        desc: '家常美味，酸甜可口，营养丰富'
    },
    {
        id: 'd9',
        name: '炸鸡翅',
        price: 25,
        sales: 2876,
        category: 'snack',
        image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop',
        emoji: '🍗',
        desc: '外酥里嫩，金黄诱人'
    },
    {
        id: 'd10',
        name: '春卷',
        price: 18,
        sales: 1654,
        category: 'snack',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&auto=format&fit=crop',
        emoji: '🥟',
        desc: '香脆可口，内馅丰富'
    },
    {
        id: 'd11',
        name: '薯条',
        price: 15,
        sales: 3234,
        category: 'snack',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop',
        emoji: '🍟',
        desc: '金黄酥脆，配上番茄酱'
    },
    {
        id: 'd12',
        name: '炸鸡块',
        price: 20,
        sales: 2100,
        category: 'snack',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800&auto=format&fit=crop',
        emoji: '🍗',
        desc: '鲜嫩多汁，外酥里嫩'
    },
    {
        id: 'd13',
        name: '可乐',
        price: 8,
        sales: 4567,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800&auto=format&fit=crop',
        emoji: '🥤',
        desc: '经典口味，冰爽解渴'
    },
    {
        id: 'd14',
        name: '雪碧',
        price: 8,
        sales: 3890,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop',
        emoji: '🥤',
        desc: '清爽柠檬味，气泡十足'
    },
    {
        id: 'd15',
        name: '橙汁',
        price: 12,
        sales: 2678,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1598387993440-aee66e36d406?w=800&auto=format&fit=crop',
        emoji: '🍊',
        desc: '鲜榨橙汁，维生素C满满'
    },
    {
        id: 'd16',
        name: '珍珠奶茶',
        price: 15,
        sales: 3456,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&auto=format&fit=crop',
        emoji: '🧋',
        desc: 'Q弹珍珠，浓郁奶香'
    }
];

/**
 * 获取所有菜品数据
 */
function getAllDishes() {
    return dishData;
}

/**
 * 根据ID获取单个菜品
 * @param {string} id - 菜品ID
 */
function getDishById(id) {
    return dishData.find(dish => dish.id === id);
}

/**
 * 根据分类获取菜品
 * @param {string} category - 分类 ('all'|'hot'|'main'|'snack'|'drink')
 */
function getDishesByCategory(category) {
    if (category === 'all') {
        return dishData;
    }
    return dishData.filter(dish => dish.category === category);
}

/**
 * 保存菜品数据到 localStorage（便于后续增删改）
 */
function saveDishesToStorage() {
    setData('dishData', dishData);
}

/**
 * 从 localStorage 加载菜品数据（如果有的话）
 */
function loadDishesFromStorage() {
    const saved = getData('dishData', null);
    return saved || dishData;
}
