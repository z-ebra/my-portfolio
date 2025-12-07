
// --- 首先，在这里导入所有你希望在这个布局中使用的组件 ---
import FullWidthImage from './FullWidthImage';
import TextBelowImage from './TextBelowImage';
import ContentImage from './ContentImage';
import ContentText from './ContentText';
import ImageTextGrid from './ImageTextGrid';
import EasySlider from './EasySlider';
import SectionHeader from './SectionHeader';
import React, { useState, useEffect } from 'react';
import GalleryJustify from './GalleryJustify';
import VideoEmbed from '../components/VideoEmbed';

// ... 导入任何其他你未来可能想用的组件

// 1. 创建我们的“组件地图”
const componentMap = {

    text: ContentText,
    centered_text: ({ text }) => (
        <div className="flex h-full items-center justify-center">
            <p className="font-serif text-base font-light whitespace-pre-line text-gray-700">{text}</p>
        </div>
    ),

    // 这里可以注册任何你已经创建的、更复杂的组件！
    image: ContentImage,
    full_width_image: FullWidthImage,
    text_below_image: TextBelowImage,
    three_column_special: ImageTextGrid,
    easy_slider: EasySlider,
    section_header: SectionHeader,
    gallery_justify: GalleryJustify,
    video_embed: VideoEmbed,

    // ... 未来可以添加 'side_by_side_slider': SideBySideSlider 等等
};

const getGapValue = (gapClass) => {
    // 提取类名中的数字部分，例如 'gap-x-5' -> '5'
    const value = gapClass.split('-').pop();
    // 如果没有数字或者不是数字，返回默认值 '0px'
    if (!value || isNaN(parseInt(value))) return '0px';
    // Tailwind 的 spacing scale: 1 unit = 0.25rem (4px)
    const remValue = parseInt(value) * 0.25;
    return `${remValue}rem`;
};

// 2. 升级 ContentBlock 组件，让它使用“组件地图”
const ContentBlock = ({ block }) => {
    // 从地图中查找对应 block.type 的组件
    const Component = componentMap[block.type];

    if (!Component) {
        // 如果找不到组件，就什么都不渲染，并给出一个警告
        console.warn(`Component of type "${block.type}" not found in componentMap.`);
        return null;
    }

    // 渲染找到的组件，并将 block.props (或者 block 本身) 作为 props 传递
    return <Component {...block.props} />;
};

// NEW: 创建一个自定义 Hook 来获取屏幕宽度
const useWindowWidth = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowWidth;
};
// --- 主组件 ---
export default function DynamicColumns({ 
  desktopColumns = 12,
  gapClass,
  columns = [],
}) {
  const windowWidth = useWindowWidth();
  const isDesktop = windowWidth >= 768; 

  const desktopFlexStyle = {
    display: 'flex',
    flexDirection: 'row',
    gap: gapClass ? getGapValue(gapClass) : '0px',
  };
  
  // 我们不再需要 mobileFlexStyle，因为移动端布局将由 Tailwind 类名控制
  
  return (
    // CHANGED: 统一了 JSX 结构，不再使用条件渲染
    <div className="my-16 px-5 md:px-0 flex flex-col md:flex-row" style={isDesktop ? desktopFlexStyle : {}}>
      {columns.map((col, index) => {
        const columnStyle = isDesktop ? {
          flexBasis: `calc(${(col.span / desktopColumns) * 100}% - ${getGapValue(gapClass)} * ${1 - (col.span / desktopColumns)})`,
          flexShrink: 0,
        } : {};

        return (
          <div key={index} style={columnStyle} className="mb-8 md:mb-0 w-full min-w-0">
            {col.content.map((block, blockIndex) => (
              <ContentBlock key={blockIndex} block={block} />
            ))}
          </div>
        );
      })}
    </div>
  );
}