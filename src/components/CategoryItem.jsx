// src/components/CategoryItem.jsx

export default function CategoryItem({ category, isActive, onFilter, onShowAll }) {
    // 复杂的样式逻辑被完美地封装在了这个组件内部
    const itemClasses = `
    group transition-all duration-500 ease-in-out
    ${isActive !== null ?
            (isActive ?
                'flex-1 basis-full' :
                'basis-0 max-w-0 opacity-0 md:-ml-10 pointer-events-none'
            )
            : 'flex-1 mb-4 md:mb-0'
        }
  `;

    return (
        <div className={itemClasses}>
            <div className="flex items-start justify-between">
                <button onClick={(e) => onFilter(e, category.key)} className="font-serif text-sm font-extralight w-full text-left transition-colors whitespace-nowrap text-gray-800 group-hover:text-blue-500 cursor-pointer">
                    <span className={isActive ? 'text-blue-500' : ''}>
                        {category.title}
                        <br />
                        <span>{category.subtitle}</span>
                    </span>
                </button>
                {isActive && (
                    <button onClick={onShowAll} className="mt-0 ml-auto flex-shrink-0 cursor-pointer pl-4 text-xs text-blue-500">
                        back to all
                    </button>
                )}
            </div>
        </div>
    );
}