// src/components/DraggableProjectCard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function DraggableProjectCard({ project, itemState, onDragStart, onDragEnd }) {
  const { x, y, status, scale: baseScale, rotation, zIndex } = itemState;

  const [isDragging, setIsDragging] = useState(false);
  const [currentPos, setCurrentPos] = useState(() => ({ x, y }));
  const prevIdRef = useRef(project.id);
  const dragOffset = useRef({ x: 0, y: 0 });
  const startClickPos = useRef({ x: 0, y: 0 });
  const navigate = useNavigate();

  // ------- 修正：ID 或初始坐标变化时，用 useEffect 重置位置 -------
  useEffect(() => {
    if (prevIdRef.current !== project.id) {
      prevIdRef.current = project.id;
    }
    setCurrentPos({ x, y });
  }, [project.id, x, y]);

  // ------- 拖拽逻辑 -------
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();

    setIsDragging(true);

    startClickPos.current = { x: e.clientX, y: e.clientY };
    dragOffset.current = {
      x: e.clientX - currentPos.x,
      y: e.clientY - currentPos.y,
    };

    onDragStart(project.id);
  };

  const handleClick = (e) => {
    const moveX = Math.abs(e.clientX - startClickPos.current.x);
    const moveY = Math.abs(e.clientY - startClickPos.current.y);
    if (moveX < 5 && moveY < 5) {
      navigate(project.linkUrl || `/project/${project.id}`);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const newX = e.clientX - dragOffset.current.x;
      const newY = e.clientY - dragOffset.current.y;
      setCurrentPos({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        onDragEnd();
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, onDragEnd]);

  // ------- 根据 status 计算目标状态（不直接写死在 JSX） -------
  let targetOpacity = 1;
  let targetScale = baseScale;
  let targetBlur = 0;

  if (isDragging) {
    targetOpacity = 1;
    targetScale = baseScale * 1.05;
    targetBlur = 0;
  } else {
    switch (status) {
      case 'entering':
        targetOpacity = 0;
        targetScale = baseScale * 0.95;
        targetBlur = 50;
        break;
      case 'active':
        targetOpacity = 1;
        targetScale = baseScale;
        targetBlur = 0;
        break;
      case 'exiting':
        targetOpacity = 0;
        targetScale = baseScale * 1.05;
        targetBlur = 50;
        break;
      default:
        break;
    }
  }

  // 拖拽时关掉位移动画，但保留透明度/模糊动画
  const transitionStyle = isDragging
    ? 'opacity 2s ease-in-out, filter 2s ease-in-out'
    : 'transform 2s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 2s ease-in-out, filter 2s ease-in-out';

  return (
    <div
      className="absolute will-change-transform"
      style={{
        transform: `translate3d(${currentPos.x}px, ${currentPos.y}px, 0) scale(${targetScale}) rotate(${
          isDragging ? 0 : rotation
        }deg)`,
        opacity: targetOpacity,
        filter: `blur(${targetBlur}px)`,
        transition: transitionStyle,
        zIndex,
        cursor: isDragging ? 'grabbing' : 'grab',
        width: '300px',
        backfaceVisibility: 'hidden',
        WebkitFontSmoothing: 'antialiased',
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <div className="block w-full h-full">
        <div
          className="
            relative w-full h-full rounded-lg overflow-hidden bg-white
            shadow-[0_20px_50px_rgba(0,0,0,0.3)]
            transition-shadow duration-500
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)]
          "
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-auto block pointer-events-none select-none"
          />

          {/* 悬停显示标题 */}
          <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
            <span className="text-white font-serif font-bold text-base tracking-widest drop-shadow-md select-none">
              {project.title}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DraggableProjectCard;
