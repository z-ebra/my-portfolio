import { useState, useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";

import Slideshow from "../components/Slideshow";
import ImageModal from "../components/ImageModal";
import ProjectHeader from "../components/ProjectHeader";
import SectionHeader from "../components/SectionHeader";
import FullWidthImage from "../components/FullWidthImage";
import TwoColumnLayout from "../components/TwoColumnLayout";
// NEW: 导入新创建的组件
import ImageTextGrid from "../components/ImageTextGrid";
import ComplexGrid from "../components/ComplexGrid";
import TextBelowImage from "../components/TextBelowImage";
// NEW: 导入新的侧边滑动组件
import SideBySideSlider from "../components/SideBySideSlider";
// 这个组件可以处理多种复杂的布局需求
import DynamicColumns from "../components/DynamicColumns";

// 通用Image和Text组件
import ContentImage from "../components/ContentImage";
import ContentText from "../components/ContentText";

import EasySlider from "../components/EasySlider"; // 确保 Slider 被 ColumnLayout 使用
import GalleryJustify from "../components/GalleryJustify";

// 项目详情页组件
export default function ProjectDetailPage() {
  // 从 URL 中获取项目 ID
  const { projectId } = useParams();
  // 项目数据状态
  const [projectData, setProjectData] = useState(null);
  // 加载状态
  const [isLoading, setIsLoading] = useState(true);
  // 模态框状态
  const [modalState, setModalState] = useState({ isOpen: false, imageUrl: "" });

  // 使用 useEffect 在组件挂载时加载项目数据
  useEffect(() => {
    // 定义异步函数加载项目数据
    const loadProjectData = async () => {
      setIsLoading(true);
      try {
        // 使用动态导入按需加载项目数据
        const module = await import(`../data/projects/${projectId}.js`);
        setProjectData(module[`project${projectId}Data`]);
      } catch (error) {
        console.error("Failed to load project data", error);
        setProjectData(null);
      } finally {
        setIsLoading(false);
      }
    };
    loadProjectData();
  }, [projectId]);

  // 打开和关闭模态框的函数
  const openModal = (imageUrl) => setModalState({ isOpen: true, imageUrl });
  const closeModal = () => setModalState({ isOpen: false, imageUrl: "" });

  // 根据加载状态和数据状态渲染不同内容
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        Loading...
      </div>
    );
  }

  // 如果没有找到项目数据，重定向到首页
  if (!projectData) {
    return <Navigate to="/" />;
  }

  // 智能渲染函数，根据数据中的 type 来决定渲染哪个组件
  const renderSection = (section, index) => {
    // 根据 section.type 渲染不同的组件
    switch (section.type) {
      // 渲染内容章节标题
      case "section_header":
        return (
          <SectionHeader
            key={index}
            title={section.title}
            enTitle={section.enTitle}
            leftAlign={section.leftAlign}
          />
        );

      // 渲染全宽图片
      case "full_width_image":
        return <FullWidthImage key={index} {...section} />;
      // 渲染双栏布局
      case "two_column":
        return <TwoColumnLayout key={index} {...section} />;

      // NEW: 添加新的 case
      case "three_column_special":
        return <ImageTextGrid key={index} {...section} />;
      case "complex_grid":
        return <ComplexGrid key={index} {...section} />;
      case "text_below_image":
        return <TextBelowImage key={index} {...section} />;

      // NEW: 添加新的 case
      case "side_by_side_slider":
        // 包裹在 ContentSection 内部，这样它就有标题了
        return <SideBySideSlider {...section} />;

      // NEW: 添加新的 case 来处理我们的通用布局
      case "dynamic_columns":
        return <DynamicColumns key={index} {...section} />;

      // 通用内容组件
      case "text":
        return <ContentText key={index} {...section} />;
      case "image":
        return <ContentImage key={index} {...section} />;

      case "easy_slider":
        return (
          // 你可以把它包裹在 ContentSection 中，也可以不包
          <SectionHeader
            key={index}
            title={section.title}
            enTitle={section.enTitle}
            leftAlign={true}
          >
            {/* 
                把 onImageClick 函数传递给 EasySlider，
                这样它内部的图片点击时就能打开大图模态框了
                */}
            <EasySlider images={section.images} onImageClick={openModal} />
          </SectionHeader>
        );
      case "gallery_justify":
        return <GalleryJustify key={index} {...section} />;

      // 默认不渲染任何内容
      default:
        return null;
    }
  };
  // 主渲染

  return (
    // REMOVED: 删除了外层的 <div className="bg-white">
    // 因为 MainLayout 会处理背景和布局
    <>
      {/* 
        REMOVED: Header 和 Footer 现在由 MainLayout 统一渲染，这里不再需要
      */}
      <main className="pt-[80px]">
        <Slideshow
          images={projectData.slideshowImages}
          onImageClick={openModal}
          objectFit="contain"
        />

        <div className="mt-8 px-5 py-10 md:px-[80px]">
          <ProjectHeader
            title={projectData.fullTitle}
            enTitle={projectData.enTitle}
            subtitle={projectData.subtitle}
            enSubtitle={projectData.enSubtitle}
            info={projectData.info}
            description={projectData.headerDescription}
          />
          {projectData.sections.map(renderSection)}
        </div>
      </main>
      <ImageModal
        isOpen={modalState.isOpen}
        imageUrl={modalState.imageUrl}
        onClose={closeModal}
      />
    </>
  );
}
