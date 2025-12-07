import { useState, useEffect, useRef, useCallback } from "react";



export default function Slideshow({
  images,
  onImageClick,
  objectFit = "cover",
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef(null);

  const nextSlide = useCallback(() => {
    // 防止在只有一张图片时也进行不必要的状态更新
    if (images.length > 1) {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }
  }, [images.length]);

  const prevSlide = () => {
    if (images.length > 1) {
      setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const startAutoplay = useCallback(() => {
    clearInterval(intervalRef.current);
    // 只有当图片多于一张时才启动自动播放
    if (images.length > 1) {
      intervalRef.current = setInterval(nextSlide, 3000);
    }
  }, [images.length, nextSlide]);

  const resetAutoplay = useCallback(() => {
    startAutoplay();
  }, [startAutoplay]);

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(intervalRef.current);
  }, [startAutoplay]);

  // 如果没有图片，可以渲染一个占位符或者什么都不渲染
  if (!images || images.length === 0) {
    // return (
    //   <div className="h-[60vh] md:h-[80vh] bg-gray-200 rounded-2xl flex items-center justify-center">
    //     No Images
    //   </div>
    // );
    return null; 
  }

  return (
    <div
      className="group relative mt-8 w-full"
      onMouseEnter={() => clearInterval(intervalRef.current)} // 悬停时暂停
      onMouseLeave={startAutoplay} // 移开时恢复
    >
      <div className="relative mx-auto flex h-[60vh] max-w-[calc(100%-40px)] items-center justify-center md:h-[80vh] md:max-w-[calc(100%-160px)]">
        {images.map((imgSrc, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex h-full w-full items-center justify-center transition-opacity duration-1000 ease-in-out ${
              index === currentSlide
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <img
              src={imgSrc}
              alt={`Slide ${index + 1}`}
              // CHANGED:
              // 1. 添加了 cursor-pointer
              // 2. 添加了 transition 和 group-hover:scale-105，让图片也有悬停放大效果
              className={`max-w-full max-h-full object-${objectFit} rounded-2xl shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105`}
              onClick={() => onImageClick(imgSrc)}
            />
          </div>
        ))}
      </div>

      {/* 只有当图片多于1张时才显示按钮 */}
      {images.length > 1 && (
        <>
          <button
            onClick={() => {
              prevSlide();
              resetAutoplay();
            }}
            className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/20 p-4 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 md:left-[40px]"
          >
            &#10094;
          </button>
          <button
            onClick={() => {
              nextSlide();
              resetAutoplay();
            }}
            className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/20 p-4 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 md:right-[40px]"
          >
            &#10095;
          </button>
        </>
      )}
    </div>
  );
}
