// src/components/ContentImage.jsx

/**
 * 一个功能强大的内容图片组件，提供丰富的布局控制选项。
 * @param {string} src - 图片源地址
 * @param {string} alt - 图片的替代文本
 * @param {boolean} rounded - 是否应用圆角和阴影
 * @param {('width'|'height'|'cover'|'contain')} fit - 图片的适应方式 ('width': 适应宽度, 'height': 适应高度, 'cover': 覆盖, 'contain': 包含)
 * @param {('start'|'center'|'end')} alignX - 水平对齐 ('start': 左, 'center': 中, 'end': 右)
 * @param {('start'|'center'|'end')} alignY - 垂直对齐 ('start': 上, 'center': 中, 'end': 下)
 * @param {string} margin - 四周的外边距，例如 '1rem', '2rem 0' (遵循 CSS margin 缩写规则)
 * @param {string} height - 容器的高度，例如 '400px' or '50vh'。当 fit='height' 时需要设置
 * @param {string} width - 容器宽度（默认 '100%'）
 * @param {string} height - 容器高度（当 fit='height' 时建议设置）
 * @param {string|number} maxWidth - 容器最大宽度，例：'640px' 或 640
 * @param {string|number} maxHeight - 容器最大高度，例：'360px' 或 360
 */
export default function ContentImage({
  src,
  alt,
  rounded = false,
  fit = "width",
  alignX = "start",
  alignY = "start",
  margin = "0",
  width = "100%",
  height = "auto",
  maxWidth, // 新增
  maxHeight, // 新增
}) {
 const toCssLen = (v) =>
    typeof v === "number" ? `${v}px` : typeof v === "string" ? v : undefined;


  // 用映射表避免动态类名，保证 Tailwind 能生成样式
  const justifyMap = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
  };
  const itemsMap = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
  };

  const wrapperClasses = [
    "flex",
    fit === "height" ? "h-full" : "",
    justifyMap[alignX] || "justify-start",
    itemsMap[alignY] || "items-start",
  ]
    .join(" ")
    .trim();

  // 盒子的尺寸与对齐（最大宽高直接限制盒子，这样内部图片用 max-w/max-h 就不会溢出）
  const wrapperStyle = { margin, width, height };
  const _maxW = toCssLen(maxWidth);
  const _maxH = toCssLen(maxHeight);
  if (_maxW) wrapperStyle.maxWidth = _maxW;
  if (_maxH) wrapperStyle.maxHeight = _maxH;

  if (alignX === "center") {
    wrapperStyle.marginLeft = "auto";
    wrapperStyle.marginRight = "auto";
  } else if (alignX === "end") {
    wrapperStyle.marginLeft = "auto";
  }

  if (alignY === "center") {
    wrapperStyle.marginTop = "auto";
    wrapperStyle.marginBottom = "auto";
  } else if (alignY === "end") {
    wrapperStyle.marginTop = "auto";
  } 

  const imageClasses = [
    // 根据 fit 选择铺法；配合下面的 imgStyle（max- 限制）避免溢出
    fit === "width"   && "w-full h-auto",
    fit === "height"  && "h-full w-auto",
    fit === "cover"   && "w-full h-full object-cover",
    fit === "contain" && "w-full h-full object-contain",
    rounded && "rounded-2xl shadow-lg",
    "block", // 避免 inline 图片底部空隙
    "max-w-full",     // 关键：不超过父容器最大宽度
    "max-h-full",     // 关键：不超过父容器最大高度
  ].filter(Boolean).join(" ");

  // 若你传了 maxHeight，但没给具体 height（fit='cover'/'contain' 时常见），
  // wrapper 会按内容自然撑高，但不会超过 maxHeight；img 的 max-h-full 保证跟随。
  const imgStyle = {}; // 这里保留给将来扩展用，当前不必设置任何内联样式

  return (
    <div className={wrapperClasses} style={wrapperStyle}>
      <img src={src} alt={alt} className={imageClasses} style={imgStyle} />
    </div>
  );
}