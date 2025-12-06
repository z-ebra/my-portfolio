// src/data/projects/1.js

export const project2Data = {
  // --- 头部信息 ---
  id: 2,
  fullTitle: "浸入绿雾",
  enTitle: "DIVING INTO A GREEN MIST",
  subtitle: "花园作为场所精神的居住社区设计",
  enSubtitle: "Garden as the GENUIS LOCI in the Cohousing Community Design",
  info: {
    year: "2024",
    type: "Residential Area 居住区",
    location: "Mézos, Landes, France法国，朗德，梅佐",
    role: "Independent Work 单人作品",
  },
  headerDescription: [
    "“自然”是贯穿人类不同文明的主题，建筑、文学等各种实践中隐含人与自然关系的持续脉络。",
    "法国梅佐交叠着两层自然：外围的朗德森林与地中海沙滩野趣欣然，小镇每户门前的花园充满生活印痕。",
    "任务书拟在梅佐镇中心新建一处居住社区。对于处在小镇向森林豁口处的场地，设计意在植入一个共同生活的花园凝集场所精神，设置“廊道——花园——天空——森林”的核心序列，让居住者体验从人工自然向野生自然的衔接。",
    "序列中观景塔承担起水平向竖直转化的作用，也为驶向场地的视野提供一幅反射着地面花园的立体景观，顶部朝向教堂，将场地与小镇其他空间关联。围绕核心序列安排居住、商业等不同功能区块，形成分级的公共空间，实现居住所需要的公共向私密过渡的层级需要。向外的集市与社区中心激活公共花园的使用，入户空间提供邻里交流的场域，朝向森林的阳台给予居住者个体存在的机会。",
    "任设计不仅将花园作为景观，也将其视为一种人类文明的空间原型，提供人与人交往的素材，将身体同建筑连接，形成“家”的意象。",
  ],
  slideshowImages: [
    "/links/2-faguo/faguo_P-main.jpg",
    "/links/2-faguo/faguo_axis.png",
    "/links/2-faguo/faguo_P-all (3).jpg",
  ],

  // --- 页面内容章节 ---
  sections: [
    //part1:项目简介
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 6, // 左栏
          content: [
            {
              type: "section_header",
              props: {
                title: "乡村生活：与自然的亲密关系",
                enTitle: "Country Life: Intimacy With Nature",
                leftAlign: true, // 特殊的左对齐标题
              },
            },
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_D-all (1).jpg",
                alt: "效果图",
                rounded: true,
                fit: "height", // 适应高度
              },
            },
            {
              type: "text",
              props: {
                text: "\n项目所在的梅佐小镇地处法国西南部的朗德省，离最近的都市，波尔多，有约一个半小时的车程。不同于处在网络中心的城市，处在边缘的梅佐乡村有着自我循环式的安逸，呈现出花园住宅的居住形式。\n\n典型的乡村生活表现着记忆中人类与自然关系的理想模型。",
              },
            },
          ],
        },
        {
          span: 6, // 右栏
          content: [
            {
              type: "section_header",
              props: {
                title: "旅游资源：自然、历史、风貌",
                enTitle: "Tourism Resources: Natural, Historic, Scenic",
                leftAlign: true, // 特殊的左对齐标题
              },
            },
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_D-all (2).jpg",
                alt: "效果图",
                rounded: true,
                fit: "height", // 适应高度
              },
            },
            {
              type: "text",
              props: {
                text: "\n美丽的自然景观和历史风貌等资源推动着旅游业成为小镇的主要产业，其发展又催促着一处新的公共地标的到来，并容纳更多游客选择此地作为第二住宅。",
              },
            },
          ],
        },
      ],
    },

    //part2:场地基因
    {
      type: "section_header",
      title: "场地基因：对偶的自然、小镇的豁口",
      enTitle: "Site Genetics: A Twin Nature, An Exclusion Of The Town",
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-4",
      columns: [
        {
          span: 6, // 左栏
          content: [
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_D-all (3).png",
                alt: "场地分析",
                rounded: false,
                margin: "5rem",
                width: "60%",
              },
            },
            {
              type: "text",
              props: {
                text: "从道路望去，可以看到：\n\n树林的薄雾、空旷的开口、绿色的收尾。\n\nView from the AV DU BORN (D63).\nYou can see :\na mist of woods, a void opening, a green ending.",
              },
            },
          ],
        },
        {
          span: 6, // 右栏
          content: [
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_D-all (4).jpg",
                alt: "场地分析",
                rounded: true,
              },
            },
          ],
        },
      ],
    },

    //part3:重构场所精神
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 6, // 中间主内容栏
          content: [
            {
              type: "section_header",
              props: {
                title: "重构场所精神",
                enTitle: "Reinforcement Of the GENIUS LOCI",
                leftAlign: true, // 特殊的左对齐标题
              },
            },
            {
              type: "text",
              props: {
                text: "\n\n最终的目标是重构场所精神，\n提供一片社区玩乐、冒险、交流、居住的花园。",
              },
            },
          ],
        },
        {
          span: 6, // 右侧空栏
          content: [
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_D-all (5).png",
                alt: "场地分析",
                rounded: false,
              },
            },
          ],
        },
      ],
    },

    //part4:设计策略
    {
      type: "section_header",
      title: "设计策略：一套以花园为中心的公共空间序列",
      enTitle: "Design Strategy: A Garden-Centered Sequence Of Public Spaces",
      leftAlign: true, // 特殊的左对齐标题
    },
    {
      type: "full_width_image",
      src: "/links/2-faguo/faguo_D-all (6).jpg",
      padding: false,
      rounded: true,
    },
    {
      type: "gallery_justify",
      rowGap: "gap-y-4", // 定义行间距
      rows: [
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            { src: "/links/2-faguo/faguo_axis.png", alt: "轴测" },
            { src: "/links/2-faguo/faguo_drawing (1).png", alt: "总图" },
          ],
        },
      ],
    },

    //part5:进入
    {
      type: "section_header",
      title: "进入：中央花园与街角集市",
      enTitle: "At Entrance: Central Garden and Street-corner Bazaar",
      leftAlign: true, // 特殊的左对齐标题
    },

    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-4",
      columns: [
        //左栏
        {
          span: 7,
          content: [
            {
              type: "full_width_image",
              props: {
                src: "/links/2-faguo/faguo_drawing-plan1.jpg",
                alt: "原型草图",
                rounded: false,
                padding: false,
              },
            },
          ],
        },
        //右栏
        {
          span: 5,
          content: [
            {
              type: "gallery_justify",
              props: {
                rowGap: "gap-y-4", // 定义行间距
                rows: [
                  {
                    gap: "gap-x-4", // 每一行内部的水平间距
                    images: [
                      {
                        src: "/links/2-faguo/faguo_P-all (3).jpg",
                        alt: "效果图",
                      },
                    ],
                  },
                  {
                    gap: "gap-x-4", // 每一行内部的水平间距
                    images: [
                      {
                        src: "/links/2-faguo/faguo_P-all (2).jpg",
                        alt: "效果图",
                        caption: {
                          body: "集市二层\nInside The Second Floor Of The Market\n集市二层设置社区书屋。不对称倾斜的坡屋顶在此起到了两层作用：面对花园檐下较低，能够保护对面隐私，面对街道檐下高，引入大量采光的同时，也与街对面小镇图书馆相互联系（图中红屋顶即为镇图书馆）。",
                          align: "left", // or 'center'，可选，默认 left
                        },
                      },
                      {
                        src: "/links/2-faguo/faguo_P-all (4).jpg",
                        alt: "效果图",
                        caption: {
                          body: "集市一层内部\n Inside The First Floor Of The Market\n平行开敞的花格玻璃开启扇，其与社区保持了亲密的互动。门前硬地为餐位外摆提供可能，再后面的水景营造氛围的同时也与住户隔断。",
                          align: "left", // or 'center'，可选，默认 left
                        },
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-4",
      columns: [
        //左栏
        {
          span: 7,
          content: [
            {
              type: "text",
              props: {
                text: "......",
              },
            },
          ],
        },
        //右栏
        {
          span: 5,
          content: [
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_drawing-section.jpg",
                alt: "效果图",
                rounded: false,
                padding: false,
                width: "100%",
              },
            },
          ],
        },
      ],
    },
    //part6:大图
    {
      type: "image",
      alt: "效果图",
      src: "/links/2-faguo/faguo_P-main.jpg",
      rounded: true,
      fit: "width",
      width: "100%",
      maxWidth: "600px",
      alignX: "center",
    },

    //part7:独立住宅
    //7.1 section header
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-4",
      columns: [
        //左栏
        {
          span: 8,
          content: [
            {
              type: "section_header",
              props: {
                title: "独立住宅",
                enTitle: "Indivisual House",
                leftAlign: true, // 特殊的左对齐标题
              },
            },
            {
              type: "text",
              props: {
                text: "集市的对面为独立住宅。\n\n凹凸排布的同时，为尽量避免对视，采光需求弱的厕所、楼梯间靠北放置，形成阻隔。南侧，各自临近自身的四家花园安排起居及餐厨空间，起居同花园之间设置推拉门，使得客厅能直接向花园打开。\n\n私家花园与社区形成亲密的邻里关系，一层靠近身体，将石材作为立面，二层立面则采用金属，反射自然绿影。从西向东，从森林到花园，两侧的阳台分别通向两种自然。组团之间空间错落，形成相互交织而又保证私密的邻里氛围。",
              },
            },
          ],
        },
        //右栏
        {
          span: 4,
          content: [],
        },
      ],
    },
    //7.2 content
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-4",
      columns: [
        //左栏
        {
          span: 3,
          content: [
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_D-all (7).jpg",
                alt: "效果图",
                rounded: false,
                padding: false,
                // alignY: "center",
                // alignX: "end",
                // width: "50%"
              },
            },
          ],
        },
        {
          span: 5,
          content: [
            {
              type: "image",
              props: {
                src: "/links/2-faguo/faguo_drawing-plan3.png",
                alt: "原型草图",
                rounded: false,
                padding: false,
                width: "75%",
                alignX: "center",
              },
            },
          ],
        },
        //右栏
        {
          span: 4,
          content: [
            {
              type: "gallery_justify",
              props: {
                rowGap: "gap-y-4", // 定义行间距
                rows: [
                  {
                    gap: "gap-x-4", // 每一行内部的水平间距
                    images: [
                      {
                        src: "/links/2-faguo/faguo_P-all (2).jpg",
                        alt: "效果图",
                      },
                    ],
                  },
                  {
                    gap: "gap-x-4", // 每一行内部的水平间距
                    images: [
                      {
                        src: "/links/2-faguo/faguo_P-all (7).jpg",
                        alt: "效果图",
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
    },

    //part8: section header
    {
      type: "section_header",
      title: "社区中心",
      enTitle: "Community Center",
      leftAlign: true, // 特殊的左对齐标题
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-4",
      columns: [
        {
          span: 8,
          content: [
            {
              type: "text",
              props: {
                text: "社区中心处在独立住宅与公寓之间，作为廊道的尽端。\n屋顶面向花园倾斜，提供一个休憩与观看的平台；一层立面紧贴花园的同时设置可自由开启，以达到室内外的灵活互通。使用上，提供多种可能，平日可以是咖啡馆，活动时也可作为社区成员分享、交流的场地。",
              },
            },
          ],
        },
      ],
    },
    {
      type: "image",
      src: "/links/2-faguo/faguo_drawing-plan4.png",
      alt: "社区中心平面",
      rounded: false,
      fit: "width",
      width: "100%",
      maxWidth: "600px",
      alignX: "center",
    },
    {
      type: "image",
      src: "/links/2-faguo/faguo_P-all (6).jpg",
      alt: "效果图",
      rounded: true,
      fit: "width",
      width: "100%",
      // maxWidth: "600px",
      alignX: "center",
    },

    //part9: section header观景塔，公寓
    {
      type: "section_header",
      title: "观景塔，公寓",
      enTitle: "Observation Tower and Appartment",
      leftAlign: true, // 特殊的左对齐标题
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-4",
      columns: [
        {
          span: 8,
          content: [
            {
              type: "text",
              props: {
                text: "社区中心与观景塔一同实现核心序列的转折，\n二者也划分出次一级服务公寓的公共空间。",
              },
            },
          ],
        },
      ],
    },
    {
      type: "gallery_justify",
      rowGap: "gap-y-4", // 定义行间距
      rows: [
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            { src: "/links/2-faguo/faguo_drawing-detail.jpg", alt: "细部图" },
            { src: "/links/2-faguo/faguo_P-all (4).jpg", alt: "效果图" },
            { src: "/links/2-faguo/faguo_P-all (1).jpg", alt: "效果图" },
          ],
        },
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            { src: "/links/2-faguo/faguo_drawing-plan2.png", alt: "平面图" },
            { src: "/links/2-faguo/faguo_P-all (11).jpg", alt: "效果图" },
          ],
        },
        {
          gap: "gap-x-4", // 每一行内部的水平间距
          images: [
            { src: "/links/2-faguo/faguo_P-all (8).jpg", alt: "效果图" },
            {
              src: "/links/2-faguo/faguo_drawing-elevation.jpg",
              alt: "立面图",
            },
          ],
        },
      ],
    },

    //part10: section header公寓

    // ... 在这里继续添加所有其他章节的数据 ...
  ],
};
