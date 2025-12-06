import { useState, useEffect, useRef } from 'react';
import DraggableProjectCard from '../components/DraggableProjectCard';
import { projectsIndex as projects } from '../data/projects/_index.js';


export default function HomePage() {
    const containerRef = useRef(null);
    const [positions, setPositions] = useState({});
    // REMOVED: 不再需要 containerSize state

    const [dragInfo, setDragInfo] = useState({
        isDragging: false,
        id: null,
        offsetX: 0,
        offsetY: 0,
        width: 0,
        height: 0,
    });
    const zIndexCounter = useRef(10);
    const hasDragged = useRef(false);

    // SIMPLIFIED: 回归到简洁的 useEffect，现在它可以正常工作了
    useEffect(() => {
        // 使用 setTimeout 确保在下一帧执行，此时 DOM 布局已完成
        const timer = setTimeout(() => {
            const container = containerRef.current;
            if (!container || container.clientWidth === 0) return;

            const containerRect = container.getBoundingClientRect();
            const newPositions = {};
            const numItems = projects.length;
            const gridCols = 4;
            const gridRows = Math.ceil(numItems / gridCols);
            const cellWidth = containerRect.width / gridCols;
            const cellHeight = containerRect.height / gridRows;

            projects.forEach((p, index) => {
                const col = index % gridCols;
                const row = Math.floor(index / gridCols);

                const tempEl = document.createElement('div');
                tempEl.className = p.size;
                document.body.appendChild(tempEl);
                const itemRect = tempEl.getBoundingClientRect();
                document.body.removeChild(tempEl);

                const paddingX = 40;
                const paddingY = 40;

                const randomX = (col * cellWidth) + Math.random() * (cellWidth - itemRect.width - paddingX);
                const randomY = (row * cellHeight) + Math.random() * (cellHeight - itemRect.height - paddingY);

                newPositions[p.id] = { x: randomX, y: randomY, z: p.id };
            });
            setPositions(newPositions);
        }, 0); // setTimeout with 0ms delay defers execution until after the browser has painted

        return () => clearTimeout(timer); // Cleanup timer on unmount
    }, []); // 依赖项为空数组，此 effect 仅在组件挂载后运行一次


    // handleMouseDown, useEffect for dragging, handleClick 等逻辑保持不变
    const handleMouseDown = (e, project) => {
        e.preventDefault();
        hasDragged.current = false;
        zIndexCounter.current += 1;
        setPositions(prev => ({ ...prev, [project.id]: { ...prev[project.id], z: zIndexCounter.current } }));
        const rect = e.currentTarget.getBoundingClientRect();
        setDragInfo({
            isDragging: true, id: project.id,
            offsetX: e.clientX - rect.left, offsetY: e.clientY - rect.top,
            width: rect.width, height: rect.height,
        });
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!dragInfo.isDragging) return;
            hasDragged.current = true;
            const container = containerRef.current;
            if (!container) return;
            const containerRect = container.getBoundingClientRect();
            const newX = e.clientX - dragInfo.offsetX;
            const newY = e.clientY - dragInfo.offsetY;
            const minX = 0;
            const minY = 0;
            const maxX = containerRect.width - dragInfo.width;
            const maxY = containerRect.height - dragInfo.height;
            const clampedX = Math.max(minX, Math.min(newX, maxX));
            const clampedY = Math.max(minY, Math.min(newY, maxY));
            setPositions(prev => ({ ...prev, [dragInfo.id]: { ...prev[dragInfo.id], x: clampedX, y: clampedY } }));
        };
        const handleMouseUp = () => {
            if (dragInfo.isDragging) {
                setDragInfo({ isDragging: false, id: null, offsetX: 0, offsetY: 0, width: 0, height: 0 });
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [dragInfo]);

    const handleClick = (e) => {
        if (hasDragged.current) {
            e.preventDefault();
        }
    };

    return (
        // MainLayout 提供了 flex-grow，这个 div 只需要 h-full 即可
        <div ref={containerRef} className="relative h-full w-full cursor-default px-[80px]">
            {/* REMOVED: 移除了条件渲染，确保卡片总是会被尝试渲染 */}
            {projects.map(project => (
                // 添加一个检查，确保 position 数据存在后再渲染
                positions[project.id] &&
                <DraggableProjectCard
                    key={project.id}
                    project={project}
                    style={{
                        left: `${positions[project.id].x}px`,
                        top: `${positions[project.id].y}px`,
                        zIndex: positions[project.id].z,
                    }}
                    onMouseDown={(e) => handleMouseDown(e, project)}
                    isDragging={dragInfo.isDragging && dragInfo.id === project.id}
                    onClick={handleClick}
                />
            ))}
        </div>
    );
}