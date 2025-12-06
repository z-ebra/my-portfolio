// src/components/EasySlider.jsx
import { useState, useEffect, useRef, useCallback } from 'react';

export default function EasySlider({ images, onImageClick }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const intervalRef = useRef(null); // 用于存储 interval ID

    // 使用 useCallback 稳定函数，防止不必要的重渲染
    const goToNext = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
    }, [images.length]);

    const goToPrev = () => {
        setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
    };

    // 启动/重置自动播放的函数
    const startAutoplay = useCallback(() => {
        // 先清除已有的，再设置新的，这就是“重置CD”
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(goToNext, 3000); // 3秒切换一次
    }, [goToNext]);

    // useEffect 负责在组件加载/图片变化时启动，并在卸载时销毁计时器
    useEffect(() => {
        if (images && images.length > 1) {
            startAutoplay(); // 初始启动自动播放
        }
        return () => clearInterval(intervalRef.current); // 组件卸载时清除
    }, [images, startAutoplay]); // 依赖于 images 和稳定后的 startAutoplay


    return (
        // onMouseEnter/Leave 负责悬停时暂停/恢复
        <div 
            className="flex flex-col md:flex-row md:gap-x-5"
            onMouseEnter={() => clearInterval(intervalRef.current)}
            onMouseLeave={startAutoplay}
        >
            <div className="group relative w-full overflow-hidden rounded-2xl shadow-lg">
                <div
                    className="flex h-full transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {images.map((src, index) => (
                        // NEW: 用一个 button 包裹图片，使其可点击并显示手形
                        <button
                            key={index}
                            onClick={() => onImageClick(src)}
                            className="h-full w-full flex-shrink-0 object-cover p-0 border-none bg-transparent cursor-pointer"
                        >
                            <img
                                src={src}
                                alt={`Slider image ${index + 1}`}
                                className="h-full w-full object-cover"
                            />
                        </button>
                    ))}
                </div>

                {/* 只有当图片多于1张时才显示按钮 */}
                {images && images.length > 1 && (
                    <>
                        <button
                            onClick={() => { goToPrev(); startAutoplay(); }} // 点击时调用 goToPrev 并重置CD
                            className="absolute top-1/2 left-4 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/50 p-2 text-black opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <button
                            onClick={() => { goToNext(); startAutoplay(); }} // 点击时调用 goToNext 并重置CD
                            className="absolute top-1/2 right-4 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/50 p-2 text-black opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}