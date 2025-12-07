import { Link } from 'react-router-dom';

export default function ProjectListItem({ project }) {

    // 1. 定义一个映射表，把数据里的字符串转换成 Tailwind 的类名
    const alignMap = {
        left: 'self-start',
        center: 'self-center',
        right: 'self-end',
    };

    // 2. 获取对应的类名，如果没有定义，默认靠左 (self-start)
    const alignClass = alignMap[project.listAlign] || 'self-start';

    return (
        // 使用 group 来协调内部元素的悬停效果
        // relative 定位是内部 absolute 定位元素的基础
        <Link to={`/project/${project.id}`} className="group relative block no-underline ">
            <div className="card-container flex flex-col">
                {/* 图片容器：圆角与阴影仅作用于图片区域 */}
                <div 
                className={`image-container overflow-hidden rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-105 ${alignClass}`}
                    style={{ width: project.listImageWidth || '100%' }}
                >
                    <img
                        src={project.listImage}
                        alt={project.fullTitle}
                        className="h-auto w-full object-cover"
                        loading="lazy" 
                    />
                </div>

                {/* 文本容器：与图片成为兄弟元素，便于整体间距控制 */}
                <div className="text-container w-full pt-4">
                    <h2 className="font-serif text-base font-normal text-gray-800 transition-colors group-hover:text-blue-500">
                        {project.fullTitle}
                    </h2>
                    <p className="mt-1 font-sans text-sm font-extralight text-gray-500 uppercase transition-colors group-hover:text-blue-500">
                        {project.enTitle || 'Project Subtitle'}
                    </p>
                    <p className="mt-2 font-sans text-sm font-extralight whitespace-pre-line text-gray-400 transition-colors group-hover:text-blue-500">
                        {project.subtitle.replace(/\|/g, '\n')}
                    </p>
                </div>
            </div>
        </Link>
    );
}