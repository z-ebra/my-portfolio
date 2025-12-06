import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function DraggableProjectCard({ project, style, onMouseDown, isDragging, onClick }) {
    const [isHovered, setIsHovered] = useState(false);
    const hoverTimeout = useRef(null);

    // 当卡片开始被拖拽时，立即取消悬停效果
    useEffect(() => {
        if (isDragging) {
            clearTimeout(hoverTimeout.current);
            setIsHovered(false);
        }
    }, [isDragging]);


    const handleMouseEnter = () => {
        if (isDragging) return;
        hoverTimeout.current = setTimeout(() => {
            setIsHovered(true);
        }, 3000);
    };

    const handleMouseLeave = () => {
        clearTimeout(hoverTimeout.current);
        setIsHovered(false);
    };

    // 恢复之前的类名逻辑，它现在可以正常工作了
    const linkClasses = [
        "block absolute text-white no-underline transition-transform duration-300",
        project.size,
        !isDragging && "hover:scale-110 hover:-translate-y-2.5 hover:z-50"
    ].filter(Boolean).join(" ");

    const itemClasses = [
        "w-full h-full cursor-grab rounded-xl shadow-md overflow-hidden flex justify-center items-center flex-col",
        "transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
        isDragging ? "!transition-none cursor-grabbing" : ""
    ].join(" ");

    const imageClasses = [
        "w-full h-full object-cover transition-all duration-500",
        isHovered ? "brightness-75 blur-lg" : "brightness-100 blur-0"
    ].join(" ");

    const overlayClasses = [
        "absolute inset-0 flex items-center justify-center transition-opacity duration-500 pointer-events-none",
        isHovered ? "opacity-100" : "opacity-0"
    ].join(" ");

    return (
        <Link
            to={`/project/${project.id}`}
            className={linkClasses}
            style={style}
            onMouseDown={onMouseDown}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            <div className={itemClasses}>
                <img src={project.image} alt={project.title} className={imageClasses} />
                <div className={overlayClasses}>
                    <span className="text-shadow text-2xl font-medium">{project.title}</span>
                </div>
            </div>
        </Link>
    );
}