// src/components/MainLayout.jsx
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function MainLayout() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // NEW: 根容器现在是 h-screen 和 flex-col，为 flex-grow 提供了基础
  const layoutWrapperClasses = [
    "flex flex-col",
    // 如果是主页，确保高度是屏幕高度；否则，至少是屏幕高度
    isHomePage ? "h-screen" : "min-h-screen" 
  ].join(" ");

  // NEW: 主内容区现在有了正确的 flex-grow 上下文
  const mainContentClasses = "flex-grow relative";

  return (
    <div className={layoutWrapperClasses}>
      <Header />
      <main className={mainContentClasses}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}