import CategoryItem from './CategoryItem'; 

export default function CategoryBar({ categories, activeCategory, onFilter, onShowAll }) {
    
    const wrapperClasses = [
        "sticky top-[80px] z-[1002] py-5",
        
        // --- 关键修改：材质必须与 Header 完全一致 ---
        "bg-white/30",       // 必须也是 white/60
        "backdrop-blur-xl",  // 必须也是 xl
        
        // 遮罩逻辑保持不变
        "[mask-image:linear-gradient(to_bottom,black_10%,black_70%,transparent_100%)]",
        "[-webkit-mask-image:linear-gradient(to_bottom,black_10%,black_70%,transparent_100%)]",
        
        // 既然背景色统一了，这个负边距非常重要，用来消除接缝线
        "-mt-[1px]" 
    ].join(" ");

    const barClasses = `
        px-5 md:px-[80px]
        flex flex-col md:flex-row md:items-start md:gap-x-10
        transition-all duration-500
    `;

    return (
        <div className={wrapperClasses}>
            <div className={barClasses}>
                {categories.map(cat => (
                    <CategoryItem
                        key={cat.key}
                        category={cat}
                        isActive={activeCategory === null ? null : activeCategory === cat.key}
                        onFilter={onFilter}
                        onShowAll={onShowAll}
                    />
                ))}
            </div>
        </div>
    );
}