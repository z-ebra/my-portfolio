import { NavLink, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isAllPage = location.pathname === '/all';

  const handleNavClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- 关键修改 1 ---
  // 这里的 maskClasses 逻辑保持不变：目录页没有底部遮罩，其他页有。
  const maskClasses = isAllPage 
    ? "" 
    : "[mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]";

  const headerClasses = [
    "fixed top-0 left-0 right-0 py-8 flex justify-between items-center z-[1001] transition-all duration-500",
    "px-5 md:px-[80px] font-serif text-base font-extralight text-gray-800",
    // --- 关键修改 2：统一定义材质 ---
    // 1. 加上半透明白色背景 (bg-white/60)，让玻璃更有“实体感”，也能掩盖下方背景色的差异
    "bg-white/30",
    // 2. 使用更强的模糊 (backdrop-blur-xl)，让效果更柔和统一
    "backdrop-blur-xl",
    // 应用遮罩
    maskClasses
  ].join(" ");

  return (
    <header className={headerClasses}>
      <NavLink 
        to="/" 
        className="transition-colors hover:text-blue-500"
        onClick={() => handleNavClick('/')}
      >
        ZZZZZZZebraaaa’s Studio
      </NavLink>
      <nav className="flex items-center space-x-12">
        <NavLink 
          to="/about" 
          className="transition-colors hover:text-blue-500"
          onClick={() => handleNavClick('/about')}
        >
          About
        </NavLink>
        <NavLink 
          to="/all" 
          className="transition-colors hover:text-blue-500"
          onClick={() => handleNavClick('/all')}
        >
          All
        </NavLink>
      </nav>
    </header>
  );
}