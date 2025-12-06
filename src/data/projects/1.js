// src/data/projects/1.js

export const project1Data = {
  // --- 头部信息 ---
  id: 1,
  fullTitle: "竹木/香火/游龙",
  enTitle: "BAMBOO, INCENSE, LONG",
  subtitle: "香火龙主题博物馆设计",
  enSubtitle: "Incense and Fire Dragon Theme Museum Design",
  info: {
    year: "2019",
    type: "Museum 博物馆",
    location: "China, Hunan, Rucheng 中国, 湖南, 汝城",
    role: "Independent Work 单人作品",
  },
  headerDescription: [
    "香火龙，与“过年”两个字深度绑定，是根植于我记忆深处的一种活动。",
    "与常见的舞龙活动相比，香火龙的不同在于所舞之“龙”是由香火编织而成。因此，舞龙多久并不由是否尽兴决定，而得听从于香火燃烧的缓急。火光的热闹离不开时间的催化，正是由于时间有所限定：一年一度，佳节团圆、村庄人聚、农闲将尽，香火龙才更为人期待，短暂的光亮才更能映衬这份超越时空的纯净欣喜。",
    "博物馆设计的主题即为香火龙这一非物质文化遗产，选址在以多个古祠堂为核心而形成斑块聚落的湖南省汝城县金山村。设计希望采用“博物馆+”的策略，将博物馆同香火龙的制作、展演结合，结合日常与节庆分时段设置功能，并将乡村生活考虑其中。原型转译为空间形成带来思考。香火龙活动期间，人群簇拥在游龙两旁的状态适合观展的需要。设计安排贯通博物馆的大空间作为叙事核心，容纳多种功能组合的可能。其以当地富产的竹作为结构材料支撑，配合自然采光降低乡村运营成本。节庆时可转化功能，使得博物馆成为香火龙展成中的新节点。",
  ],
  slideshowImages: [
    "/links/1-xianghuolong/xianghuolong-P-all (1).jpg",
    "/links/1-xianghuolong/xianghuolong_P-axis.jpg",
    "/links/1-xianghuolong/xianghuolong-P-all (5).jpg",
  ],

  // --- 页面内容章节 ---
  sections: [
    {
      type: "section_header",
      title: "香火龙: 一种非物质文化遗产",
      enTitle: "Incense Fire Dragon: An Intangible Cultural Heritage",
    },

    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 1, // 左侧空栏
          content: [],
        },
        {
          span: 10, // 中间主内容栏
          content: [
            {
              type: "image",
              props: {
                src: "/links/1-xianghuolong/dia-2.png",
                alt: "香火龙制作流程图",
                rounded: true,
                padding: true,
              },
            },
            {
              type: "image",
              props: {
                src: "/links/1-xianghuolong/dia-3.png",
                alt: "制作流程细节图",
                rounded: true,
                padding: true,
              },
            },
          ],
        },
        {
          span: 1, // 右侧空栏
          content: [],
        },
      ],
    },

    {
      type: "section_header",
      title: "空间概念原型",
      enTitle: "Space Concept Prototype",
      leftAlign: true, // 特殊的左对齐标题
    },

    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-12",
      columns: [
        {
          span: 8, // 左栏
          content: [
            // 这里直接调用我们注册在 map 里的 TextBelowImage 组件
            {
              type: "full_width_image",
              props: {
                // 把所有需要传给 <TextBelowImage /> 的 props 放在这里
                src: "/links/1-xianghuolong/dia-7.png",
                alt: "原型草图",
                rounded: false,
                padding: false,
              },
            },
          ],
        },
        {
          span: 4, // 右栏
          content: [
            // 这里调用基础的 'text' 组件，它会渲染成一个 <p> 元素，如果需要的话继续添加
            {
              type: "centered_text",
              props: {
                text: "a. 龙在街上游走，将人群划分为两个部分：\n  紧靠香火龙与两侧闲散围观。\n\nb. 香火龙展演的整体语境内，孩童在人群中穿梭游戏，\n  不受展演活动影响。\n\nc. 展区作为类龙的核心空间，划分出两侧放松部分；\n  体块作为类孩童的活力空间，不规律插入在各处，构成活力要素。",
              },
            },
          ],
        },
      ],
    },

    //村落环境应对
    {
      type: "section_header",
      title: "村落环境应对",
      enTitle: "Village Environmental Response",
      leftAlign: true,
    },

    {
      type: "three_column_special", // NEW TYPE
      images: [
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-1D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-2D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-3D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-4D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-5D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-6D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-7D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-8D.png",
        "/links/1-xianghuolong/dia-yuanxing/dia-yuanxing-9D.png",
      ],
      headers: ["image", "site elements", "application"],
      descriptions: [
        {
          title: "远景| 自然风光——平台",
          text: "当地民居通过二层平台将美景引入使用者视线",
        },
        {
          title: "中景| 祠堂村落——体量",
          text: "多氏族的各个祠堂形成多中心，辐射、影响聚落中民居的聚合形态",
        },
        {
          title: "近景| 居民生活—灰空间",
          text: "灰空间容纳居民农闲时的活动，是村民公共活动的场所",
        },
      ],
    },

    //结构逻辑
    {
      type: "section_header",
      title: "结构逻辑",
      enTitle: "Structural Logic",
      leftAlign: true,
    },

    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 3, // 左侧空栏
          content: [
            {
              type: "full_width_image",
              props: {
                src: "/links/1-xianghuolong/dia-9.png",
                alt: "结构模型",
                rounded: true,
                padding: false,
              },
            },
          ],
        },
        {
          span: 9, // 中间主内容栏
          content: [
            {
              type: "image",
              props: {
                src: "/links/1-xianghuolong/xianghuolong_P-axis.jpg",
                alt: "香火龙制作流程图",
                rounded: true,
                padding: false,
              },
            },
          ],
        },
      ],
    },

    // {
    //     type: 'complex_grid', // NEW TYPE
    //     mainImage: {
    //         src:
    //         '/links/1-xianghuolong/xianghuolong_P-axis.jpg',
    //         alt: '结构模型'
    //     },
    //     sideImages: [
    //         { src: '/links/1-xianghuolong/dia-12.jpg',
    //             caption: '入口圆筒, 用线香围合。' },
    //         { src: '/links/1-xianghuolong/dia-13.jpg', caption: '报告厅, 用阳光板围合。' },
    //         { src: '/links/1-xianghuolong/dia-14.jpg', caption: '出口圆筒, 用竹条围合。' },
    //     ],
    // },

    //
    {
      type: "section_header",
      title: "入口面对祠堂水塘，以灰空间引入，",
      enTitle: "Structural Logic",
      leftAlign: true,
    },

    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 1, // 左侧空栏
          content: [],
        },
        {
          span: 10, // 中间主内容栏
          content: [
            {
              type: "centered_text",
              props: {
                text: "入口面对祠堂水塘，界面透明，将室内外空间贯通关联；\n侧面长线条由檐下灰空间构成，提供村民与游客休憩的场所。",
              },
            },
          ],
        },
        {
          span: 1, // 右侧空栏
          content: [],
        },
      ],
    },

    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-12",
      columns: [
        {
          span: 7, // 左栏
          content: [
            // 这里直接调用我们注册在 map 里的 TextBelowImage 组件
            {
              type: "image",
              props: {
                // 把所有需要传给 <TextBelowImage /> 的 props 放在这里
                src: "/links/1-xianghuolong/siteplan.png",
                alt: "原型草图",
                rounded: true,
                padding: false,
              },
            },
          ],
        },
        {
          span: 5, // 右栏
          content: [
            // 这里调用基础的 'text' 组件，它会渲染成一个 <p> 元素，如果需要的话继续添加
            {
              type: "image",
              props: {
                src: "/links/1-xianghuolong/xianghuolong-P-all (3).jpg",
                alt: "原型草图",
                rounded: true,
                padding: false,
              },
            },
            {
              type: "image",
              props: {
                src: "/links/1-xianghuolong/xianghuolong-P-all (7).jpg",
                alt: "原型草图",
                rounded: true,
                padding: false,
              },
            },
          ],
        },
      ],
    },

    //最终效果图
    {
      type: "text_below_image", // NEW TYPE
      src: "/links/1-xianghuolong/xianghuolong-P-all (1).jpg",
      alt: "最终效果图",
      text: "竹棚下的展厅为常设展，平日展示香火龙展演的制作、出发、游行、化天的系列过程。节日时，展厅清空，成为香火龙的制作空间，展厅的展品成为活动的“非遗”。",
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12,
      gapClass: "gap-x-12",
      columns: [
        {
          span: 6, // 左栏
          content: [
            {
              type: "full_width_image",
              props: {
                // 把所有需要传给 <TextBelowImage /> 的 props 放在这里
                src: "/links/1-xianghuolong/xianghuolong-P-all (5).jpg",
                alt: "效果图",
                rounded: true,
                padding: false,
              },
            },
          ],
        },
        {
          span: 6, // 右栏
          content: [
            // 这里调用基础的 'text' 组件，它会渲染成一个 <p> 元素，如果需要的话继续添加
            {
              type: "full_width_image",
              props: {
                // 把所有需要传给 <TextBelowImage /> 的 props 放在这里
                src: "/links/1-xianghuolong/drawing-1.png",
                alt: "平面图",
                rounded: true,
                padding: false,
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
          span: 1, // 左侧空栏
          content: [],
        },
        {
          span: 10, // 中间主内容栏
          content: [
            {
              type: "centered_text",
              props: {
                text: "过年期间，站在村落广场望向建筑的景象。\n有演出计划时，平日香火龙的常设展厅临时化为香火龙的制作场所。\n制作完成后，香火龙可以自由地穿过博物馆，博物馆成为香火龙展演路线的一部分。",
              },
            },
          ],
        },
        {
          span: 1, // 右侧空栏
          content: [],
        },
      ],
    },

    {
      type: "section_header",
      title: "结构逻辑",
      enTitle: "Structural Logic",
      leftAlign: true,
    },
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 2, // 左侧空栏
          content: [
            {
              type: "image",
              props: {
                src: "/links/1-xianghuolong/dia-11.png",
                alt: "结构模型",
                rounded: true,
                fit: "height", // 适应宽度（默认）
              },
            },
          ],
        },
        {
          span: 10, // 中间主内容栏
          content: [
            {
              type: "easy_slider", // NEW TYPE
              props: {
                // 把所有需要传给 <EasySlider /> 的 props 放在这里
                images: [
                  "/links/1-xianghuolong/xianghuolong-P-all (4).jpg",
                  "/links/1-xianghuolong/xianghuolong-P-all (6).jpg",
                  "/links/1-xianghuolong/xianghuolong-P-all (9).jpg",
                ],
              },
            },
          ],
        },
      ],
    },

    // ... 在这里继续添加所有其他章节的数据 ...
  ],
};
