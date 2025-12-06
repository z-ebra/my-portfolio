// src/data/projects/1.js

export const project5Data = {
  // --- 头部信息 ---
  id: 5,
  fullTitle: "隐于庙市",
  enTitle: "LIKE A TEMPLE-MARKET BLENDS IN THE AIR",
  subtitle: "虎坊桥片区城市综合体设计",
  enSubtitle: "Hufangqiao Area Urban Complex Design",
  info: {
    year: "2022",
    type: "Research | Museum 研究 | 博物馆",
    location: "Haidian, Beijing, China 中国，北京，海淀",
    role: "Independent Work单人作品 ",
  },
  headerDescription: [
    "大体量综合体与细密的北京旧城肌理可以怎样互动，创造一种整体的形式语言？虎坊桥片区城市综合体的设计正体现了对这一问题的思考。",
    "浮在杂院上的树冠、马路边民居上的森林广告布景给行人深刻影响，恰是同一元素在不同环境中的分化表演，暗示着异质性空间介入其中的方法：托举、渐变、由点成面、作为景观与纳入景观。综合体的设计正在这样的巧合中孕育：杂院中支起的盒子逐渐汇聚为完整体量，反射的玻璃直接将行道树的宽阔树冠作为立面形象，下方是为开放的、旧城稀缺的公共空间。",
    "更进一步，对于历史地段的更新，与形式同样重要的是对于人和生活的思考。设计警惕过度的绅士化而丢失身份认同，寻找历史基因在新环境中重新编码的机会。“八大胡同寻京戏，琉璃厂里赏文玩”，在电商直播以人为本的2.0时代，设计在策划层面提出“庙会日常化”的顶层构想，在信息时代将传统庙会解构并拓展到日常的文玩产业运作当中。", "设计的界限可以无限宽广。在此设计中，建筑追求的是完整的时空同构，保留从过去到未来各维度的叙事要素，最终目的是寻求富有生命力的生活。",
  ],
  slideshowImages: [
    "/links/5-hufangqiao/hfq_axis.png",
    "/links/5-hufangqiao/hfq_per (1).png",
    "/links/5-hufangqiao/hfq_draw-section.png",
  ],

  // --- 页面内容章节 ---
  sections: [

    //part1:概念提出：庙会日常化 Concept Proposal: Normalization of Temple-Market 
    {
      type: "section_header",
      title: "概念提出：庙会日常化",
      enTitle: "Concept Proposal: Normalization of Temple-Market ",
      leftAlign: true,
    },
    {
      type: "image",
      src: "/links/5-hufangqiao/hfq_dia (1).jpg",
      alt: "概念图",
      rounded: false,
      width: "100%",
      fit: "width",
      maxWidth: "800px",
      alignX: "center",
      margin: "5rem 0 0 0",
    },
    {
      type: "image",
      src: "/links/5-hufangqiao/hfq_draw-site.jpg",
      alt: "总平面图",
      rounded: false,
      width: "100%",
      fit: "width",
      maxWidth: "800px",
      alignX: "center",
      margin: "0 0 5rem 0",
    },
    //part2:方案形态生成过程Generation Of Morphology
    {
      type: "section_header",
      title: "方案形态生成过程",
      enTitle: "Generation Of Morphology",
      leftAlign: true,
    },
    {
      type: "text",
      text: "凹凸界面 \n平行树冠\n斜街接口\n布景术\n渐变",
      alignX: "center",
      size: 'xl',
    },
    {
      type: "image",
      src: "/links/5-hufangqiao/hfq_dia (2).png",
      alt: "草图",
      rounded: false,
      width: "100%",
      fit: "width",
      maxWidth: "800px",
      alignX: "center",
      margin: "5rem 0",
    },
    {
      type: "image",
      src: "/links/5-hufangqiao/hfq_dia (3).jpg",
      alt: "概念图",
      rounded: false,
      width: "100%",
      fit: "width",
      maxWidth: "800px",
      alignX: "center",
      margin: "0 0 10rem 0",
    },
    //part3:主要空间形态Main Spatial Forms
    {
      type: "text",
      text: "地段内含一地铁出入口，\n设计在其出口处插入圆筒，\n设置文玩展廊的功能，连接地上、地面、地下，\n将城市纵向的空间体验联通为一整体。\n\n\n\n",
      alignX: "left",
      size: 'xl',
    },
    {
      type: "gallery_justify",
      rowGap: "gap-y-4", // 定义行间距
      rows: [
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            {
              src: "/links/5-hufangqiao/hfq_dia (4).png", alt: "概念图"
            },
            { src: "/links/5-hufangqiao/hfq_draw-section.png", alt: "剖透" },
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
                src: "/links/5-hufangqiao/hfq_draw-plan-1.jpg",
                alt: "一层平面图",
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
              type: "image",
              props: {
                src: "/links/5-hufangqiao/hfq_draw-plan-3.jpg",
                alt: "一层平面图",
                rounded: true,
                padding: true,
              },
            },
          ],
        },
      ],
    },
    //part4:三条长街
    {
      type: "section_header",
      title: "三条长街",
      enTitle: "Three Long Streets",
      leftAlign: true,
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [

        //middle column
        {
          span: 4,
          content: [
            {
              type: "image",
              props: {
                src: "/links/5-hufangqiao/hfq_per-street2-1.jpg",
                alt: "中部长街",
                rounded: true,

              },
            },
            {
              type: "image",
              props: {
                src: "/links/5-hufangqiao/hfq_per-street2-2.png",
                alt: "街角透视图",
                rounded: true,
                margin: "2rem 0 ",

              },
            },
          ],
        },
        //right column
        {
          span: 4,
          content: [
            {
              type: "image",
              props: {
                src: "/links/5-hufangqiao/hfq_per-street3-1.jpg",
                alt: "北长街",
                rounded: true,
                padding: true,
              },
            },
            {
              type: "image",
              props: {
                src: "/links/5-hufangqiao/hfq_per-street3-2.png",
                alt: "街角透视图",
                rounded: true,
                margin: "2rem 0 ",
              },
            },
          ],
        },
        //left column
        {
          span: 4,
          content: [
            {
              type: "image",
              props: {
                src: "/links/5-hufangqiao/hfq_per-street1-1.jpg",
                alt: "南侧长街",
                rounded: true,
                padding: true,
              },
            },
            {
              type: "image",
              props: {
                src: "/links/5-hufangqiao/hfq_per-street1-2.png",
                alt: "街角透视图",
                rounded: true,
                margin: "2rem 0 ",
              },
            },
          ],
        },
      ],
    }


    // ... 在这里继续添加所有其他章节的数据 ...
  ],
};
