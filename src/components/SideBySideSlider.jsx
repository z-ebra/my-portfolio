// src/components/SideBySideSlider.jsx
import { useState } from 'react';

export default function SideBySideSlider({ leftImage, rightImages }) {
    const [currentSlide, setCurrentSlide] = useState(0);

    const goToNext = () => {
        setCurrentSlide((prev) => (prev + 1) % rightImages.length);
    };

    const goToPrev = () => {
        setCurrentSlide((prev) => (prev - 1 + rightImages.length) % rightImages.length);
    };

    return (
        // 使用 flex 布局创建两栏，移动端 (md:) 以下变为垂直堆叠
        <div className="my-8 flex flex-col md:flex-row md:gap-x-5">

            {/* 左栏：静态图片 */}
            {/* flex-1 让它在桌面端占据可用空间 */}
            <div className="mb-5 flex-1 md:mb-0">
                <img
                    src={leftImage.src}
                    alt={leftImage.alt}
                    className="h-auto w-full rounded-2xl object-cover shadow-lg"
                />
            </div>

            {/* 右栏：滑动轮播图 */}
            {/* flex-[2] 让它在桌面端占据两倍于左栏的空间 */}
            {/* relative 用于按钮定位，overflow-hidden 用于裁切滑出屏幕的图片 */}
            <div className="group relative flex-[2] overflow-hidden rounded-2xl shadow-lg">

                {/* 滑动容器：通过 transform 来移动 */}
                <div
                    className="flex h-full transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {/* 渲染所有幻灯片图片 */}
                    {rightImages.map((src, index) => (
                        <img
                            key={index}
                            src={src}
                            alt={`Slider image ${index + 1}`}
                            // flex-shrink-0 和 w-full/h-full 确保每张图片都占满容器
                            className="h-full w-full flex-shrink-0 object-cover"
                        />
                    ))}
                </div>

                {/* 内部切换按钮 */}
                {/* 默认透明，group-hover 时显示 */}
                <button
                    onClick={goToPrev}
                    className="absolute top-1/2 left-4 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/50 p-2 text-black opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button
                    onClick={goToNext}
                    className="absolute top-1/2 right-4 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/50 p-2 text-black opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>

            </div>
        </div>
    );
}