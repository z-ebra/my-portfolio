// src/data/projects/1.js

export const project3Data = {
  // --- 头部信息 ---
  id: 3,
  fullTitle: "城中村包容性更新的渐进式策略研究",
  enTitle: "PROGRESSIVE STRATEGIES FOR URBAN VILLIAGE INCLUSIVE REGENERATION",
  subtitle: "清河三街城中村更新设计",
  enSubtitle: "QINGHE 3RD STREET Urban Village Regeneration Design",
  info: {
    year: "2024",
    type: "Research | Urban Design | Community Center 研究 | 城市设计 | 社区中心",
    location: "Haidian, Beijing, China 中国，北京，海淀",
    role: "Collaborative Work 合作作品",
  },
  headerDescription: [
    "清河三街城中村位于清河万象汇东北侧，是现代住区肌理中的一片自建房聚落斑块。从原农村发展到现今，三街为新市民提供了可支付、但非正规的住房，却也凸显了消防、停车以及缺乏生活设施等矛盾。",
    "此次设计研究以“包容性视角”应对基础民生导向的更新诉求，以“渐进式策略”排布问题阶段，实现整体提质。通过激活存量资源、发挥公共服务辐射作用、置入标准模块、强化文化符号的策略，设计对包括三个国有产权的、多尺度的节点进行了综合改造：三角地在考虑紧迫的电动车停车问题的同时，提供可打卡的趣味门户形象与休憩交流的平台；120号院将晾晒与公共交往整体考虑，营造亲切的生活景象；超市发节点利用旧建筑之间原来私自占用的缝隙，提供便民服务的配套与社团活动的场所，提供更多加强社区凝聚力的机会。",
    "设计意在探究城中村未来的另一种可能性，避免大拆大建模式下一轮又一轮的的城中村重生。",
  ],
  slideshowImages: [
    "/links/3-qinghe/qinghe_per (1).png",
    "/links/3-qinghe/qinghe_axis.png",
    "/links/3-qinghe/qinghe_per (2).png",
  ],

  // --- 页面内容章节 ---
  sections: [

    //part1:清河三街的现状与主要问题      Major Issues In The Renewal Of Qinghe 3rd Street
    {
      type: "section_header",
      title: "清河三街的现状与主要问题",
      enTitle: "Major Issues In The Renewal Of Qinghe 3rd Street",
      leftAlign: true,
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_dia (1).jpg",
      alt: "现状图",
      rounded: false,
    },

    //part2:包容性视角——基础民生导向的更新诉求
    {
      type: "section_header",
      title: "包容性视角 | 渐进式策略 | 形象语汇",
      enTitle: "Inclusive Perspective | Gradual Strategy | Visual Vocabulary",
      leftAlign: true,
    },
    {
      type: "text",
      text: "包容性视角——基础民生导向的更新诉求 \n Inclusive Perspective —— The Renewal Demands Oriented by Basic Livelihood \n渐进式策略——存量资源点、城市结构、辐射效应、模块置入 \nGradual Strategy —— Stock Resources Points, Urban Structure, Radiation Effect, Module Placement \n形象语汇——“取自城中村”的设计要素与范式 \nVisual Vocabulary —— Design Elements and Paradigms \"Derived from Urban Villages\"",
      alignX: "left",
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_dia (2).jpg",
      alt: "问题图",
      rounded: false,
    },

    //part3:街道立面模块
    {
      type: "section_header",
      title: "街道立面模块",
      enTitle: "Street Elevation Block",
      leftAlign: true,
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_dia (3).jpg",
      alt: "街道立面模块图",
      rounded: false,
    },

    //part4:主要节点
    {
      type: "section_header",
      title: "主要节点",
      enTitle: "Major Nodes",
      leftAlign: true,
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_draw-site.jpg",
      alt: "总平面图",
      rounded: true,
      fit: "width",
      width: "100%",
      maxWidth: "500px",
      alignX: "center",
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-4",
      columns: [
        {
          span: 6,
          content: [
            {
              type: "text",
              props: {
                text: "入口小鸟节点\nEntry \"Bird\" Node",
                alignX: "left",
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
                text: "三角地 & 120号院\nTriangle Land & 120th Courtyard",
                alignX: "left",
              },
            },
          ],
        },
      ],
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_dia (4).jpg",
      alt: "入口小鸟节点,三角地,120号院",
      rounded: true,
      fit: "width",
      width: "100%",

    },

    {
      type: "section_header",
      title: "超市发节点——公共交往",
      enTitle: "Node Chaoshifa: for Public Communication ",
      leftAlign: true,
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_per (1).png",
      alt: "超市发节点",
      rounded: true,
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-4",
      columns: [
        {
          span: 6,
          content: [
            {
              type: "image",
              props: {
                src: "/links/3-qinghe/qinghe_dia (5).png",
                alt: "超市发节点",
                rounded: true,
              },
            },
          ],
        },
        {
          span: 6,
          content: [
            {
              type: "image",
              props: {
                src: "/links/3-qinghe/qinghe_dia (6).png",
                alt: "超市发节点",
                rounded: true,
              },
            },
          ],
        },
      ],
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_dia (7).png",
      alt: "剖面",
      rounded: true,
    },

    {
      type: "text",
      text: "“超市发”更新平面图 Chaoshifa renewal Plan",
      alignX: "center",
    },

    {
      type: "image",
      src: "/links/3-qinghe/qinghe_draw-chaoshifaplan.jpg",
      alt: "平面",
      rounded: true,
      fit: "width",
      width: "100%",
      maxWidth: "500px",
      alignX: "center",
      margin: "5rem 0",
    },


    {
      type: "gallery_justify",
      rowGap: "gap-y-4", // 定义行间距
      rows: [
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            { src: "/links/3-qinghe/qinghe_per (4).jpg", alt: "效果图" },
            { src: "/links/3-qinghe/qinghe_per (5).jpg", alt: "效果图" },
          ],
        },
      ],
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_per (3).png",
      alt: "效果图",
      rounded: true,
      fit: "width",
      width: "100%",
      maxWidth: "500px",
      alignX: "center",
      margin: "5rem 0",
    },
    {
      type: "text",
      text: "“新旧缝隙中的绿植庭院\nA Green Courtyard At The Seam Of Old And New",
      alignX: "center",
    },
    {
      type: "image",
      src: "/links/3-qinghe/qinghe_per (6).png",
      alt: "效果图",
      rounded: true,
      fit: "width",
      width: "100%",
      maxWidth: "500px",
      alignX: "center",
      margin: "5rem 0",
    },

    // ... 在这里继续添加所有其他章节的数据 ...
  ],
};
