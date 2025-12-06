// src/data/projects/1.js

export const project4Data = {
  // --- 头部信息 ---
  id: 4,
  fullTitle: "三山五园博物馆设计",
  enTitle: "San-Shan-Wu-Yuan MUSEUM",
  subtitle: "眼动追踪人因实验介入博物馆设计的设计方法研究",
  enSubtitle: "A Design Methodology Study Of Eye-Tracking Human Factors Experiments Intervening In Museum Design",
  info: {
    year: "2022",
    type: "Research | Museum 研究 | 博物馆",
    location: "Haidian, Beijing, China 中国，北京，海淀",
    role: "Independent Work单人作品 ",
  },
  headerDescription: [
    "此设计是建筑人因工程学如何与建筑设计这一课题下的探索。",
    "建筑地下入口常因空间封闭等特点，造成行人进入意愿的低下。研究分析了空间可视深度对建筑地下入口吸引力的可能影响。",
    "基于眼动追踪技术、主观打分与访谈，研究进一步设计实验，探究了空间可视深度与建筑地下入口吸引力之间的关系，并对得到的眼动热力图、打分结果与访谈文本进行分析。人因实验支持了增大空间可视深度或可增加地下入口的吸引力这一猜想。", "三山五园文化艺术中心的设计是前文研究与传统建筑设计方法论综合的结果。", "对于遗址公园这一性质的场地，设计提出应对策略：以地下姿态放置建筑主体，地面以上留下轻盈的入口盒子。不同入口盒子的设计既有空间体验的考量，也在前序实验的基础上设置可视深度的不同变量。设计考虑了一套以数据支持空间动态变化的方法：实体空间/虚拟现实中，不同入口的受欢迎表现可作为其持续营造内部场景的支持。",
  ],
  slideshowImages: [
    "/links/4-sswy/sswy_per (1).png",
    "/links/4-sswy/sswy_axis.jpg",
    "/links/4-sswy/sswy_per (2).png",
    "/links/4-sswy/sswy_per (3).png",
    "/links/4-sswy/sswy_per (4).png",
    "/links/4-sswy/sswy_per (5).png",
    "/links/4-sswy/sswy_per (6).png",
  ],

  // --- 页面内容章节 ---
  sections: [

    //part1:人因实验Human Factors Experiment
    {
      type: "section_header",
      title: "人因实验",
      enTitle: "Human Factors Experiment",
      leftAlign: true,
    },
    {
      type: "gallery_justify",
      rowGap: "gap-y-4", // 定义行间距
      rows: [
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            { src: "/links/4-sswy/sswy_dia (1).jpg", alt: "实验图" },
            { src: "/links/4-sswy/sswy_dia (2).jpg", alt: "实验图" },
          ],
        },
      ],
    },
    //part2:方案形态生成过程Generation Of Morphology
    {
      type: "section_header",
      title: "方案形态生成过程",
      enTitle: "Generation Of Morphology",
      leftAlign: true,
    },
    {
      type: "gallery_justify",
      rowGap: "gap-y-4", // 定义行间距
      rows: [
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            { src: "/links/4-sswy/sswy_dia (3).jpg", alt: "实验图" },
            { src: "/links/4-sswy/sswy_dia (4).jpg", alt: "实验图" },
          ],
        },
      ],
    },

    {
      type: "image",
      src: "/links/4-sswy/sswy_per (1).png", alt: "效果图", rounded: true, fit: "width", width: "100%", margin: "5rem 0",
    },
    {
      type: "image",
      src: "/links/4-sswy/sswy_per (3).png", alt: "效果图", rounded: true, fit: "width", width: "100%", margin: "5rem 0",
    },
    {
      type: "image",
      src: "/links/4-sswy/sswy_per (8).png", alt: "效果图", rounded: true, fit: "width", width: "100%", margin: "5rem 0",
    },
    {
      type: "image",
      src: "/links/4-sswy/sswy_draw-site.jpg",
      alt: "总平面图",
      fit: "width", 
      width: "100%",
      maxWidth: "500px",
      alignX: "center",
      margin: "5rem 0",
      rounded: true,
    },
    {
      type: "image",
      src: "/links/4-sswy/sswy_dia (5).png", alt: "地下空间入口图", rounded: true, fit: "width", width: "100%", margin: "5rem 0",
    },
   

    // ... 在这里继续添加所有其他章节的数据 ...
  ],
};
