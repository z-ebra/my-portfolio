// src/pages/AboutPage.jsx

// 我们只需要导入这两个强大的通用组件
import DynamicColumns from "../components/DynamicColumns";
import ContentText from "../components/ContentText";

export default function AboutPage() {
    // 我们将页面内容定义为一个数据对象，这使得修改和维护变得非常容易
    const aboutPageData = {
        type: 'dynamic_columns',
        desktopColumns: 12,
        gapClass: 'gap-x-24', // 设置一个较大的列间距
        columns: [
            {
                span: 6, // 左栏占 5/12
                content: [
                    {
                        type: 'image',
                        props: {
                            src: '/links/0-/头像.jpg', // 你的头像占位图
                            alt: 'Haoran Tan',
                            fit: 'cover', // 让图片覆盖整个容器
                            rounded: false, // 无圆角
                            width: '50%', // 宽度占满列
                            alignX: "center",
                            alignY: "center",
                        }
                    }
                ]
            },
            {
                span: 6, // 右栏占 7/12
                content: [
                    {
                        type: 'text',
                        props: {
                            text: "Hello, I'm Haoran.\n你好, 我是谭浩然",
                            font: 'serif',
                            size: 'xl',
                            weight: 'normal',
                            color: 'text-gray-800'
                        }
                    },
                    {
                        type: 'text',
                        props: {
                            text: '空间设计师/平面设计/游戏策划',
                            font: 'serif',
                            size: 'base',
                            weight: 'light',
                            color: 'text-gray-600',
                            className: 'mt-8' // 使用 className 添加上边距
                        }
                    },
                    {
                        type: 'text',
                        props: {
                            text: '"从日常到不日常, 捕捉梦的瞬间, 编织一段旅程体验。"',
                            font: 'serif',
                            size: 'base',
                            weight: 'light',
                            color: 'text-gray-600',
                            className: 'mt-4'
                        }
                    },
                    {
                        type: 'text',
                        props: {
                            text: '在我的工作中, 我会关注:',
                            font: 'serif',
                            size: 'base',
                            weight: 'light',
                            color: 'text-gray-800',
                            className: 'mt-12'
                        }
                    },
                    {
                        type: 'text',
                        props: {
                            text: '01 | 设计与逻辑 (Design & Logic)\n02 | 洞察与同理心 (Empathy)\n03 | 热爱与沉浸 (Passion)',
                            font: 'serif',
                            size: 'base',
                            weight: 'light',
                            color: 'text-gray-800',
                            className: 'mt-4'
                        }
                    }
                ]
            }
        ]
    };

    return (
        // 使用 MainLayout 自动提供的 Header 和 Footer
        <main className="relative z-10 pt-[120px]">
            {/* 
        我们不再需要手写 h1, p 等标签，
        而是直接调用我们强大的通用布局组件，并把数据传给它！
      */}
            <DynamicColumns {...aboutPageData} />
        </main>
    );
}