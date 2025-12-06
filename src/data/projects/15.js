// src/data/projects/1.js

export const project15Data = {
  // --- 头部信息 ---
  fullTitle: '“窗外”美育活动',
  enTitle: 'Beyond the Window: Aesthetic Education Activity',
  subtitle: "支教/调研/展览",
  enSubtitle: "Volunteer Teaching/Research/Exhibition",
  info: {
    year: "2021-2024",
    // type: "",
    location: "Beijing/Zhejiang/Yunnan/Sichuan, China 中国，北京/浙江/云南/四川",
    role: "Collaborate Work 合作作品",
  },
  headerDescription: [],
  slideshowImages: [
    '/links/7-graphic/chuangwai-1.png',
    '/links/7-graphic/chuangwai-2.png',
    '/links/7-graphic/chuangwai-3.png',
    '/links/7-graphic/chuangwai-4.png',
    '/links/7-graphic/chuangwai-5.png',
  ],

  // --- 页面内容章节 ---
  sections: [
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 6,
          content: [
            {
              type: "image",
              props: {
                src: '/links/7-graphic/chuangwai-3.png',
                alt: "展板设计",
                rounded: true,
                padding: true,
              },
            },
          ],
        },
        {
          span: 6,
          content: [
            {
              type: "text",
              props: {
                text: "线下展览\n\n《与美同行：在春天，种下一颗美的种子》",
                alignY: "Top",
                size: '2xl',
                link: "https://mp.weixin.qq.com/s/6eZA3c5x5D5R0Xpv7joPYg",
              },
            },            {
              type: "text",
              props: {
                text: "https://mp.weixin.qq.com/s/6eZA3c5x5D5R0Xpv7joPYg",
                alignX: "left",
                size: 'xs',
                color: "text-gray-300",
                link: "https://mp.weixin.qq.com/s/6eZA3c5x5D5R0Xpv7joPYg",
              },
            },
          ],
        },
      ],
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 6,
          content: [
            {
              type: "image",
              props: {
                src: '/links/7-graphic/chuangwai-2.png',
                alt: "展板设计",
                rounded: true,
                padding: true,
              },
            },
          ],
        },
        {
          span: 6,
          content: [
            {
              type: "text",
              props: {
                text: "线上展览\n\n《夏天躲进了贮藏室》",
                alignY: "Top",
                size: '2xl',
                link: "https://mp.weixin.qq.com/s/0zcY4BtM7xtXGM9ZboeaYQ",
              },
            },            {
              type: "text",
              props: {
                text: "https://mp.weixin.qq.com/s/0zcY4BtM7xtXGM9ZboeaYQ",
                alignX: "left",
                size: 'xs',
                color: "text-gray-300",
                link: "https://mp.weixin.qq.com/s/0zcY4BtM7xtXGM9ZboeaYQ",
              },
            },
          ],
        },
      ],
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 6,
          content: [
            {
              type: "image",
              props: {
                src: '/links/7-graphic/chuangwai-1.png',
                alt: "展板设计",
                rounded: true,
                padding: true,
              },
            },
          ],
        },
        {
          span: 6,
          content: [
            {
              type: "text",
              props: {
                text: "调研\n\n《一群大学生的美育支教行动》",
                alignY: "Top",
                size: '2xl',
                link: "https://mp.weixin.qq.com/s/GeD3_2iWwXF_pgYboMvF1Q",
              },
            },            {
              type: "text",
              props: {
                text: "https://mp.weixin.qq.com/s/GeD3_2iWwXF_pgYboMvF1Q",
                alignX: "left",
                size: 'xs',
                color: "text-gray-300",
                link: "https://mp.weixin.qq.com/s/GeD3_2iWwXF_pgYboMvF1Q",
              },
            },
          ],
        },
      ],
    },
    // ... 在这里继续添加所有其他章节的数据 ...
  ],
};
