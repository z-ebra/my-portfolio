// src/data/projects/_index.js

// 这个数组包含了所有项目在列表页和主页需要展示的最少信息。
// 确保这里的 id 和详情文件的文件名（如 1.js）一致。

export const projectsIndex = [
    // 项目 1
    {
        id: 1,
        title: '竹木/香火/游龙', // 用于主页悬停
        category: 'architecture', // 用于 all 页面筛选
        size: 'w-80 h-96', // 主页卡片尺寸
        image: '/links/1-xianghuolong/xianghuolong_P-axis.jpg', // 主页卡片图片 (建议用垂直图片)
        listImage: "/links/1-xianghuolong/xianghuolong_P-innerMain.png", // all 页面列表图片 (建议用水平图片)
        fullTitle: '竹木/香火/游龙', // all 页面显示的标题
        // NEW: 添加 enTitle 字段
        enTitle: 'BAMBOO, INCENSE, LONG',
        subtitle: '' // all 页面显示的副标题
    },

    // 项目 2
    {
        id: 2,
        title: '浸入绿雾', // 用于主页悬停
        category: 'architecture', // 用于 all 页面筛选
        size: 'w-80 h-96', // 主页卡片尺寸
        image: '/links/2-faguo/faguo_P-main.jpg', // 主页卡片图片 (建议用垂直图片)
        listImage: "/links/2-faguo/faguo_P-main.jpg", // all 页面列表图片 (建议用水平图片)
        fullTitle: '浸入绿雾', // all 页面显示的标题
        // NEW: 添加 enTitle 字段
        enTitle: 'BAMBOO, INCENSE, LONG',
        subtitle: '' // all 页面显示的副标题
    },

    // 项目 3
    {
        id: 3,
        title: '清河三街城中村更新设计',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/3-qinghe/qinghe_per (1).png',
        listImage: '/links/3-qinghe/qinghe_per (1).png',
        fullTitle: '清河三街城中村更新设计',
        enTitle: 'QINGHE 3RD STREET Urban Village Regeneration Design',
        subtitle: ''
    }, {
        id: 4,
        title: '三山五园博物馆设计',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/4-sswy/sswy_per (1).png',
        listImage: '/links/4-sswy/sswy_per (1).png',
        fullTitle: '三山五园博物馆设计',
        enTitle: 'San-Shan-Wu-Yuan MUSEUM',
        subtitle: ''
    }, {
        id: 5,
        title: '隐于庙市',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/5-hufangqiao/hfq_per (1).png',
        listImage: '/links/5-hufangqiao/hfq_per (1).png',
        fullTitle: '隐于庙市',
        enTitle: 'LIKE A TEMPLE-MARKET BLENDS IN THE AIR',
        subtitle: '虎坊桥片区城市综合体设计|Hufangqiao Area Urban Complex Design'
    }, {
        id: 6,
        title: '历历奔赴：圆明园“天然图画”景区茶室设计',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/6-others/llbf-1.jpg',
        listImage: '/links/6-others/llbf-1.jpg',
        fullTitle: '历历奔赴：圆明园“天然图画”景区茶室设计',
        enTitle: 'Tea Room Design Of Natural Picture Scenic In Yuanmingyuan',
        subtitle: ''
    }, {
        id: 7,
        title: '创意站场',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/6-others/cyzc-1.jpeg',
        listImage: '/links/6-others/cyzc-1.jpeg',
        fullTitle: '创意站场',
        enTitle: 'Creative Station',
        subtitle: '大学设计研发生产中心 | University Design R&D Production Center'
    },
    {
        id: 8,
        title: '学术集市：教学研讨中心',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/6-others/xsjs-1.jpeg',
        listImage: '/links/6-others/xsjs-1.jpeg',
        fullTitle: '学术集市：教学研讨中心',
        enTitle: "Academic Bazaar: Teaching Seminar Center",
        subtitle: ''
    },

    {
        id: 9,
        title: '北京城市绿廊更新企划之树村摇滚重寻实验',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/6-others/shucun-1.jpeg',
        listImage: '/links/6-others/shucun-1.jpeg',
        fullTitle: '北京城市绿廊更新企划之树村摇滚重寻实验',
        enTitle: 'Beijing Urban Green Corridor Renewal Project - Shucun Rock Re-search Experiment',
        subtitle: ''
    }, {
        id: 10,
        title: 'BiLINEcycle小月河沿段景观设计',
        category: 'architecture',
        size: 'w-72 h-80',
        image: '/links/6-others/xiaoyuehe-1.jpeg',
        listImage: '/links/6-others/xiaoyuehe-1.jpeg',
        fullTitle: 'BiLINEcycle小月河沿段景观设计',
        enTitle: 'BilLINEcycle: Landscaping Along The Xiaoyue River',
        subtitle: ''
    },
    //graphic
    {
        id: 11,
        title: '话剧《向上，向下》海报、折页',
        category: 'graphic',
        size: 'w-72 h-80',
        image: '/links/7-graphic/updown-1.png',
        listImage: '/links/7-graphic/updown-1.png',
        listImageWidth: "50%",
        listAlign: "center",
        fullTitle: '话剧《向上，向下》海报、折页',
        enTitle: 'Poster & Brochure Design for the Play "Upward & Downward"',
        subtitle: ''
    },
    {
        id: 12,
        title: '话剧《我们的小镇》',
        category: 'graphic',
        size: 'w-72 h-80',
        image: '/links/7-graphic/wmdxz-1.png',
        listImage: '/links/7-graphic/wmdxz-1.png',
        listImageWidth: "75%",
        listAlign: "center",
        fullTitle: '话剧《我们的小镇》',
        enTitle: 'Poster & Brochure Design for the Play "Our Town"',
        subtitle: ''
    },
    {
        id: 13,
        title: '2024·昆山杯 系列物料',
        category: 'graphic',
        size: 'w-72 h-80',
        image: '/links/7-graphic/ksb-1.png',
        listImage: '/links/7-graphic/ksb-1.png',
        fullTitle: '2024·昆山杯 系列物料',
        enTitle: '2024·Kunshan Cup Series Materials',
        subtitle: ''
    },
    {
        id: 14,
        title: '微展览：支教旅程',
        category: 'graphic',
        size: 'w-72 h-80',
        image: '/links/7-graphic/zhanlan-1.jpeg',
        listImage: '/links/7-graphic/zhanlan-1.jpeg',
        fullTitle: '微展览：支教旅程',
        enTitle: 'Mini Exhibition: Volunteer Teaching Journey',
        subtitle: ''
    },
    {
        id: 15,
        title: '“窗外”美育活动',
        category: 'graphic',
        size: 'w-72 h-80',
        image: '/links/7-graphic/chuangwai-1.png',
        listImage: '/links/7-graphic/chuangwai-1.png',
        fullTitle: '“窗外”美育活动',
        enTitle: 'Beyond the Window: Aesthetic Education Activity',
        subtitle: ''
    },

    //photography
    {
        id: 16,
        title: 'Woods',
        category: 'photography',
        size: 'w-72 h-80',
        image: '/links/photo/woods-2/woods-2_0003.jpg',
        listImage: '/links/photo/woods-2/woods-2_0003.jpg',
        fullTitle: 'Woods',
        enTitle: ' ',
        subtitle: ''
    },
    {
        id: 17,
        title: 'Moments',
        category: 'photography',
        size: 'w-72 h-80',
        image: '/links/photo/moments-3/moments-3_0001.jpg',
        listImage: '/links/photo/moments-3/moments-3_0001.jpg',
        fullTitle: 'Moments',
        enTitle: ' ',
        subtitle: ''
    },
    {
        id: 18,
        title: 'Vastness',
        category: 'photography',
        size: 'w-72 h-80',
        image: '/links/photo/vastness-1/vastness-1_0004.jpg',
        listImage: '/links/photo/vastness-1/vastness-1_0004.jpg',
        fullTitle: 'Vastness',
        enTitle: ' ',
        subtitle: ''
    },
    // 项目 16 (示例)
    {
        id: 19,
        title: '失落文明博物馆探秘',
        category: 'game',
        size: 'w-72 h-80',
        image: '/links/9-museum/图片4.png',
        listImage: '/links/9-museum/图片4.png',
        fullTitle: '失落文明博物馆探秘',
        enTitle: ' ',
        subtitle: '关卡demo'
    },
];


// 我们也可以把 categories 数据放在这里，因为它也是全局共享的。
export const categories = [
    { key: 'architecture', title: '建筑设计', subtitle: '\nArchitecture Design' },
    {
        key: 'graphic',
        title: '平面设计与展览设计',
        subtitle: 'Graphic Design & \nExhibition Design'
    },
    {
        key: 'photography',
        title: '摄影与绘画',
        subtitle: 'Photograph & \nPainting'
    },
    { key: 'game', title: '游戏', subtitle: '\nGames' },
];