// src/hooks/useScrollToTop.js
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 当路由路径发生变化时，将窗口滚动到顶部
    window.scrollTo(0, 0);
  }, [pathname]); // 依赖项是 pathname，所以每次 URL 变化都会触发

  return null; // 这个 Hook 不需要返回任何东西
}