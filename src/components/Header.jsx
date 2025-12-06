import { NavLink, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  // NEW: 点击导航链接时的处理函数
  const handleNavClick = (path) => {
    // 如果点击的是当前页面的链接，手动滚动到顶部
    if (location.pathname === path) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth' // 使用平滑滚动效果
      });
    }
  };

  // REMOVED: 删除了所有 isScrolled 和 isHomePage 的状态和 useEffect 逻辑

  // NEW: 定义了统一的羽化模糊样式
  const headerClasses = [
    "fixed top-0 left-0 right-0 py-8 flex justify-between items-center z-[1001] transition-all duration-500",
      "px-5 md:px-[80px] font-serif text-base font-extralight text-gray-800",
    // 固定的背景模糊效果
    "backdrop-blur-md",
    // 应用 CSS 遮罩以实现羽化效果 (需要在 index.css 中定义)
    "[mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]",
    "[-webkit-mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]"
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