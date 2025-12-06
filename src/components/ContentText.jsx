// src/components/ContentText.jsx
import React from 'react';

/**
 * 一个功能强大的、可高度配置的文本内容组件。
 * @param {string|string[]} text - 要渲染的文本或文本段落数组
 * @param {'p'|'h1'|'h2'|'h3'|'span'|'div'} as - 渲染的 HTML 标签
 * @param {'left'|'center'|'right'} alignX - 文本水平对齐
 * @param {'top'|'center'|'bottom'} alignY - 容器内垂直对齐
 * @param {string} size - Tailwind 字体尺寸 ('xs'|'sm'|'base'|'lg'|'xl'|'2xl'|'3xl'...)
 * @param {string} weight - Tailwind 字重 ('thin'|'extralight'|'light'|'normal'|'medium'|'semibold'|'bold'|'black')
 * @param {string} font - 字体族 ('sans'|'serif'|'mono'|'han-sans'|'han-serif')
 * @param {string} color - Tailwind 文本颜色类名 (如 'text-gray-700'，原样透传)
 * @param {string} className - 额外类名
 * @param {string} link - 如果提供，文本将作为链接渲染
 */
export default function ContentText({
  text,
  as: AsComponent = 'p',
  alignX = 'left',
  alignY = 'top',
  size = 'base',
  weight = 'light',
  font = 'serif',
  color = 'text-gray-700',
  className = '',
  link = null
}) {

  // 如果 link prop 存在，则强制使用 'a' 标签
  // 否则，使用从 as prop 传入的组件 (默认为 'p')
  const ComponentToRender = link ? 'a' : AsComponent;

  // 对齐类
  const textAlignClasses = { left: 'text-left', center: 'text-center', right: 'text-right' };
  const verticalAlignClasses = { top: 'items-start', center: 'items-center', bottom: 'items-end' };

  // 安全映射：避免动态模板字符串被 Tailwind 裁剪
  const sizeMap = {
    xs:'text-xs', sm:'text-sm', base:'text-base', lg:'text-lg',
    xl:'text-xl', '2xl':'text-2xl', '3xl':'text-3xl', '4xl':'text-4xl',
    '5xl':'text-5xl', '6xl':'text-6xl'
  };
  const weightMap = {
    thin:'font-thin', extralight:'font-extralight', light:'font-light',
    normal:'font-normal', medium:'font-medium', semibold:'font-semibold',
    bold:'font-bold', black:'font-black'
  };
  const fontMap = {
    sans:'font-sans', serif:'font-serif', mono:'font-mono',
    'han-sans':'font-han-sans', 'han-serif':'font-han-serif' // 我们自定义的工具类
  };

  const fontClass   = fontMap[font] || 'font-serif';
  const sizeClass   = size.startsWith('text-') ? size : (sizeMap[size] || 'text-base');
  const weightClass = weight.startsWith('font-') ? weight : (weightMap[weight] || 'font-light');
  const colorClass  = color; // 颜色允许你直接传完整类名，如 'text-neutral-800'
  const alignXClass  = alignX.startsWith('text-') ? alignX : (textAlignClasses[alignX] || 'text-left');
  const alignYClass  = alignY.startsWith('items-') ? alignY : (verticalAlignClasses[alignY] || 'items-start');


  const baseTextClasses = [
    'whitespace-pre-line', // 支持 \n 换行
    'break-words',         // 长词/URL 断行
    fontClass,
    sizeClass,
    weightClass,
    colorClass,
    alignXClass,
    alignYClass,
    link ? 'hover:text-blue-600 transition-colors' : '',
    className
  ].filter(Boolean).join(' ');

  // 链接专用的 props
  const linkProps = link ? {
    href: link,
    target: '_blank',
    rel: 'noopener noreferrer'
  } : {};

  const renderContent = () => {
    if (Array.isArray(text)) {
      return text.map((paragraph, idx) => (
        <ComponentToRender key={idx} className={baseTextClasses} {...linkProps}>
          {paragraph}
        </ComponentToRender>
      ));
    }
    return (
      <ComponentToRender className={baseTextClasses} {...linkProps}>
        {text}
      </ComponentToRender>
    );
  };

  if (alignY !== 'top') {
    // 给容器 w-full/min-w-0，避免在 flex 布局下被内容撑出意外宽度
    return (
      <div className={`flex h-full w-full min-w-0 ${verticalAlignClasses[alignY]}`}>
        <div className="w-full">{renderContent()}</div>
      </div>
    );
  }
  return renderContent();
}
