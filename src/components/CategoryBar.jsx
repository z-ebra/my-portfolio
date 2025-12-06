// src/components/CategoryBar.jsx
import CategoryItem from './CategoryItem'; 

export default function CategoryBar({ categories, activeCategory, onFilter, onShowAll }) {
    // Wrapper classes for sticky positioning and backdrop effects
    const wrapperClasses = `
    sticky top-[80px] z-[1002] py-5
    backdrop-blur-md
    [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]
    [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]
  `;

    const barClasses = `
    px-5 md:px-[80px]
    flex flex-col md:flex-row md:items-start md:gap-x-10
    transition-all duration-500
  `;

    return (
        <div className={wrapperClasses}>
            <div className={barClasses}>
                {/* "All" category */}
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