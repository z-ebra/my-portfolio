import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  projectsIndex as projects,
  categories,
} from "../data/projects/_index.js";
import ProjectListItem from "../components/ProjectListItem";
import Header from "../components/Header";
import AllPageFooter from "../components/AllPageFooter";
import CategoryBar from "../components/CategoryBar";

export default function AllProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // State 现在完全由下面的 useEffect 驱动
  const [activeCategory, setActiveCategory] = useState(null);
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [isGridVisible, setIsGridVisible] = useState(true);
  const [scrollActiveCategory, setScrollActiveCategory] = useState(null); // 未筛选时用于高亮 CategoryBar

  // refs: 为每个分类的 section 建立引用（用于 IntersectionObserver）
  const sectionRefs = useRef({});

  // NEW LOGIC: 这是我们唯一的 useEffect，它只监听 URL 的变化
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");

    // 启动淡出动画
    setIsGridVisible(false);

    // 在动画进行中，更新数据和状态
    setTimeout(() => {
      setActiveCategory(categoryFromUrl);
      setFilteredProjects(
        categoryFromUrl
          ? projects.filter((p) => p.category === categoryFromUrl)
          : projects
      );
      // 启动淡入动画
      setIsGridVisible(true);
    }, 300); // 动画时长
  }, [searchParams]); // 唯一的依赖项是 searchParams！

  // 在未筛选情况下，监听滚动，实时高亮当前进入视口的分类
  useEffect(() => {
    if (activeCategory !== null) {
      setScrollActiveCategory(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // 选取可见度最高的 section 作为当前分类
        let topEntry = null;
        for (const entry of entries) {
          if (
            !topEntry ||
            entry.intersectionRatio > topEntry.intersectionRatio
          ) {
            topEntry = entry;
          }
        }
        if (topEntry && topEntry.isIntersecting) {
          const key = topEntry.target.getAttribute("data-category-key");
          if (key) setScrollActiveCategory(key);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -60% 0px", // 提前在视窗中部触发，体验更自然
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    // 观察所有分类 section
    categories.forEach((cat) => {
      const el = sectionRefs.current[cat.key];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeCategory, categories]);

  // handleFilter 现在只负责更新 URL
  const handleFilter = (e, categoryKey) => {
    e.preventDefault();
    setSearchParams({ category: categoryKey }, { replace: true });
  };

  // handleShowAll 也只负责更新 URL
  const handleShowAll = (e) => {
    e.preventDefault();
    setSearchParams({}, { replace: true });
  };

  // 将项目按分类分组
  const projectsByCategory = categories.reduce((acc, cat) => {
    acc[cat.key] = projects.filter((p) => p.category === cat.key);
    return acc;
  }, {});

  const isFiltered = activeCategory !== null;

  return (
    <div className="gradient-bg flex min-h-screen flex-col">
      <Header />

      <main className="relative z-10 flex-grow pt-[80px]">
        <CategoryBar
          categories={categories}
          activeCategory={activeCategory}
          onFilter={handleFilter}
          onShowAll={handleShowAll}
          highlightKey={activeCategory === null ? scrollActiveCategory : null}
        />

        <div
          className={`px-5 md:px-[80px] mt-10 transition-opacity duration-300 ${
            isGridVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {isFiltered ? (
            // 已筛选：仅显示该分类一列
            <div className="grid grid-cols-1 md:grid-cols-1">
              <div className="flex flex-col  gap-10">
                {projects
                  .filter((p) => p.category === activeCategory)
                  .map((project) => (
                    <div key={project.id} className="w-full">
                      <ProjectListItem project={project} />
                    </div>
                  ))}
              </div>
            </div>
          ) : (
            // 未筛选：
            // - 移动端：单列纵向（每个分类一个 section，便于滚动高亮）
            // - 桌面端：四列（每个分类占一列，即使为空也显示空列）
            <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
              {categories.map((cat) => (
                <section
                  key={cat.key}
                  ref={(el) => {
                    sectionRefs.current[cat.key] = el;
                  }}
                  data-category-key={cat.key}
                  className="flex flex-col min-h-full gap-10 md:gap-5" // <--- 修改 1: 为列添加gap
                >
                  {projectsByCategory[cat.key].length > 0 ? (
                    projectsByCategory[cat.key].map((project) => (
                      <div key={project.id} className="w-full">
                        <ProjectListItem project={project} />
                      </div>
                    ))
                  ) : (
                    <div className="w-full" />
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      </main>

      <AllPageFooter />
    </div>
  );
}
