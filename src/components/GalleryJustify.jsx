// src/components/GalleryJustify.jsx
import { useState, useEffect, useRef } from 'react';

/** 读取横向 gap（column-gap），兼容只设 gap-x-* 的场景 */
function getHorizontalGap(el) {
  if (!el) return 0;
  const cs = getComputedStyle(el);
  const col = cs.getPropertyValue('column-gap') || cs.columnGap;
  const gap = cs.getPropertyValue('gap') || cs.gap;

  let px = 0;
  if (col && col !== 'normal') {
    px = parseFloat(col);
  } else if (gap && gap !== 'normal') {
    const parts = gap.trim().split(/\s+/);
    const second = parts[1] || parts[0];
    px = parseFloat(second);
  }
  return Number.isFinite(px) ? px : 0;
}

/** 单行：等高自适应 + 每张图片可带 caption */
function JustifiedRow({ images = [], gapClass = 'gap-x-4', containerWidth = 0 }) {
  const rowRef = useRef(null);
  const [imageDimensions, setImageDimensions] = useState([]);
  const [commonHeight, setCommonHeight] = useState(0);

  // 预加载尺寸
  useEffect(() => {
    const promises = images.map((img) =>
      new Promise((resolve) => {
        const im = new Image();
        im.src = img.src;
        im.onload = () =>
          resolve({
            src: img.src,
            alt: img.alt,
            aspectRatio: im.naturalWidth / im.naturalHeight,
            caption: img.caption || null,
          });
        im.onerror = () =>
          resolve({
            src: img.src,
            alt: img.alt,
            aspectRatio: 16 / 9,
            caption: img.caption || null,
          });
      })
    );
    Promise.all(promises).then((dims) => setImageDimensions(dims));
  }, [images]);

  // 按列的真实宽度计算共同高度
  useEffect(() => {
    if (containerWidth > 0 && imageDimensions.length > 0 && rowRef.current) {
      const gapValue = getHorizontalGap(rowRef.current);
      const totalAspectRatio = imageDimensions.reduce((s, d) => s + d.aspectRatio, 0);
      const availableWidth = containerWidth - (imageDimensions.length - 1) * gapValue;
      const height = availableWidth / totalAspectRatio;
      if (Number.isFinite(height) && height > 0) setCommonHeight(height);
    }
  }, [imageDimensions, gapClass, containerWidth]);

  return (
    <div ref={rowRef} className={`w-full flex flex-row items-start ${gapClass}`}>
      {imageDimensions.map((dim, index) => {
        const itemWidth = dim.aspectRatio * commonHeight;

        const cap = dim.caption;
        const isSimple = typeof cap === 'string';
        const align = (cap && cap.align) || 'left';
        const alignClass = align === 'center' ? 'text-center' : 'text-left';

        return (
          <div key={index} className="flex-none" style={{ width: `${itemWidth}px` }}>
            {/* 图片固定行高，caption 自适应 */}
            <div
              className="w-full overflow-hidden rounded-lg shadow-md"
              style={{ height: `${commonHeight}px` }}
            >
              <img src={dim.src} alt={dim.alt} className="w-full h-full object-cover" />
            </div>

            {/* caption（可选） */}
            {cap && (
              <div className={`mt-2 ${alignClass}`}>
                {!isSimple && cap.title && (
                  <div className="font-han-serif text-gray-700 text-sm font-medium leading-snug">
                    {cap.title}
                  </div>
                )}
                {!isSimple && cap.subtitle && (
                  <div className="font-han-sans text-gray-700 text-xs leading-snug">
                    {cap.subtitle}
                  </div>
                )}
                <div className="font-serif text-gray-400 text-xs leading-5 whitespace-pre-line break-words">
                  {isSimple ? cap : cap.body}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function GalleryJustify({ rows = [], rowGap = 'gap-y-4' }) {
  const galleryRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      if (entries[0]) setContainerWidth(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={galleryRef} className={`w-full min-w-0 flex flex-col ${rowGap} my-0`}>
      {rows.map((row, i) => (
        <JustifiedRow
          key={i}
          images={row.images}
          gapClass={row.gap}
          containerWidth={containerWidth}
        />
      ))}
    </div>
  );
}
