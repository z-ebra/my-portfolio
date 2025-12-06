// src/data/projects/1.js

export const project7Data = {
  // --- 头部信息 ---
  id: 7,
  fullTitle: "创意站场",
  enTitle: "Creative Station",
  subtitle: "大学设计研发生产中心",
  enSubtitle: "University Design R&D Production Center",
  info: {
    year: "2021",
    type: "Education 教育建筑",
    location: "Tsinghua University, Beijing, China 中国，北京，清华大学",
    role: "Collaborative Work 合作作品",
  },
  headerDescription: [],
  slideshowImages: [
    "/links/6-others/cyzc-1.jpeg",
    "/links/6-others/cyzc-2.jpeg",
    "/links/6-others/cyzc-3.jpeg",
  ],

  // --- 页面内容章节 ---
  sections: [
    {
      type: "dynamic_columns",
      desktopColumns: 12, // 桌面端总栏数
      gapClass: "gap-4", // 列间距
      columns: [
        {
          span: 1,
          content: [
          ],
        },
        {
          span: 10,
          content: [
            {
              type: "gallery_justify",
              props: {
                rowGap: "gap-y-20", // 定义行间距
                rows: [
                  {
                    gap: "gap-x-4", // 每一行内部的水平间距
                    images: [
                      {
                        src: "/links/6-others/cyzc- (5).png",
                        alt: "创意站场"
                      },
                      {
                        src: "/links/6-others/cyzc- (6).png",
                        alt: "创意站场"
                      },
                      {
                        src: "/links/6-others/cyzc- (8).png",
                        alt: "创意站场"
                      },
                      {
                        src: "/links/6-others/cyzc- (9).png",
                        alt: "创意站场"
                      },
                    ],
                  },
                  {
                    gap: "gap-x-4", // 每一行内部的水平间距
                    images: [
                      { src: "/links/6-others/cyzc- (1).png", alt: "创意站场" },
                      { src: "/links/6-others/cyzc- (2).png", alt: "创意站场" },
                      { src: "/links/6-others/cyzc- (3).png", alt: "创意站场" },
                      { src: "/links/6-others/cyzc- (7).png", alt: "创意站场" },
                    ],
                  },
                ],
              },
            },
          ],
        },
        {
          span: 1,
          content: [
          ],
        },
      ],
    },


    {
      type: "image",
      src: "/links/6-others/cyzc- (4).png",
      alt: "创意站场",
      rounded: true,
      width: "100%",
      fit: "width",
      maxWidth: "500px",
      alignX: "center",
      margin: "5rem 0",
    }


    // ... 在这里继续添加所有其他章节的数据 ...
  ],
};
