// 定义一个 ColumnContent 组件，用于根据内容类型渲染不同的内容
// 接收一个 content 属性，包含要渲染的内容信息
const ColumnContent = ({ content }) => {
    // 检查内容类型是否为图片
    if (content.type === 'image') {
        // 如果是图片类型，渲染 img 标签
        // src 属性使用 content.src 提供的图片路径
        // alt 属性使用 content.alt 提供的替代文本（用于可访问性）
        // className 设置为 "h-auto w-full" 使图片自适应容器宽度，高度自动调整
        return <img src={content.src} alt={content.alt} className="h-auto w-full" />;
    }

    // 检查内容类型是否为HTML
    if (content.type === 'html') {
        // 如果是HTML类型，使用 dangerouslySetInnerHTML 渲染HTML内容
        // 注意：dangerouslySetInnerHTML 存在XSS安全风险，仅在信任内容来源时使用
        // __html 属性用于指定要渲染的HTML字符串
        return <div dangerouslySetInnerHTML={{ __html: content.content }} />;
    }

    // 如果内容类型不匹配任何已知类型，返回 null（不渲染任何内容）
    return null;
};

// 导出默认的 TwoColumnLayout 组件
// 接收 left 和 right 两个属性，分别表示左右两列的内容
export default function TwoColumnLayout({ left, right }) {
    return (
        // 主容器 div
        // className 解析：
        // my-8: 上下外边距为 2rem（根据Tailwind配置）
        // flex: 使用flex布局
        // flex-col: 默认（移动端）为垂直排列
        // md:grid: 在中等屏幕及以上（md断点，通常768px）使用grid布局
        // md:grid-cols-12: 中等屏幕以上将容器分为12列
        // md:gap-x-5: 中等屏幕以上列之间的水平间距为1.25rem
        <div className="my-8 flex flex-col md:grid md:grid-cols-12 md:gap-x-5">
            {/* 左侧留白列 */}
            {/* className 解析：
                hidden: 默认隐藏
                md:col-span-1: 中等屏幕以上占1列
                md:block: 中等屏幕以上显示为块级元素
            */}
            <div className="hidden md:col-span-1 md:block"></div>

            {/* 左列内容容器 */}
            {/* className 解析：
                w-full: 宽度占满父容器（移动端）
                md:col-span-4: 中等屏幕以上占4列
            */}
            <div className="w-full md:col-span-4">
                {/* 渲染左列内容，将 left 属性传递给 ColumnContent 组件 */}
                <ColumnContent content={left} />
            </div>

            {/* 右列内容容器 */}
            {/* className 解析：
                mt-8: 移动端顶部外边距为2rem（与左列分隔开）
                w-full: 宽度占满父容器（移动端）
                md:col-span-7: 中等屏幕以上占7列
                md:mt-0: 中等屏幕以上取消顶部外边距
            */}
            <div className="mt-8 w-full md:col-span-7 md:mt-0">
                {/* 渲染右列内容，将 right 属性传递给 ColumnContent 组件 */}
                <ColumnContent content={right} />
            </div>
        </div>
    );
}
