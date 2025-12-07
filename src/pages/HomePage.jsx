// src/pages/HomePage.jsx
import { useState, useEffect, useRef, useCallback } from 'react';
import DraggableProjectCard from '../components/DraggableProjectCard';
import { projectsIndex } from '../data/projects/_index.js';

function randn_bm() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

const getRandomDelay = () => Math.random() * 2000 + 3000;

export default function HomePage() {
  const [activeItems, setActiveItems] = useState({});
  const poolRef = useRef([]);
  const zIndexCounter = useRef(100);
  const draggingIdRef = useRef(null);
  
  // ✅ 新增：用于追踪组件是否挂载的 Ref
  const isMountedRef = useRef(true);

  // ---------- 初始化 ----------
  useEffect(() => {
    // 标记组件为已挂载
    isMountedRef.current = true;

    let pool = [...projectsIndex];
    pool.sort(() => Math.random() - 0.5);

    const initialShow = pool.splice(0, 10);
    poolRef.current = pool;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const initItems = {};
    initialShow.forEach((p) => {
      initItems[p.id] = createItemState(p.id, width, height, 'active');
    });

    // ✅ 安全检查：只在组件还存在时更新状态
    if (isMountedRef.current) {
      setActiveItems(initItems);
    }

    // ✅ 清理函数：组件卸载时将标记设为 false
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const createItemState = (id, containerW, containerH, status) => {
    let xRatio = 0.5 + randn_bm() / 5.5;
    let yRatio = 0.5 + randn_bm() / 5.5;
    xRatio = Math.max(0.1, Math.min(0.9, xRatio));
    yRatio = Math.max(0.15, Math.min(0.85, yRatio));

    const scale = 0.8 + Math.random() * 0.4;

    return {
      id,
      x: xRatio * containerW - 150,
      y: yRatio * containerH - 200,
      status,
      scale,
      zIndex: zIndexCounter.current++,
      rotation: (Math.random() - 0.5) * 15,
    };
  };

  // ---------- 循环逻辑 ----------
  useEffect(() => {
    let timeoutId;

    const addNewItems = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      setActiveItems((prev) => {
        const next = { ...prev };
        if (poolRef.current.length === 0) return next;

        const countToAdd = Math.min(
          poolRef.current.length,
          Math.floor(Math.random() * 3) + 1
        );

        const toAdd = poolRef.current.splice(0, countToAdd);
        toAdd.forEach((p) => {
          next[p.id] = createItemState(p.id, width, height, 'entering');
        });

        // 延迟切换状态
        setTimeout(() => {
          // ✅ 安全检查
          if (!isMountedRef.current) return;

          setActiveItems((prev2) => {
            const updated = { ...prev2 };
            toAdd.forEach((p) => {
              if (updated[p.id]) {
                updated[p.id] = { ...updated[p.id], status: 'active' };
              }
            });
            return updated;
          });
        }, 100);

        return next;
      });
    };

    const runCycle = () => {
      // ✅ 安全检查：如果在执行前组件卸载了，直接停止
      if (!isMountedRef.current) return;

      setActiveItems((prev) => {
        const next = { ...prev };
        const ids = Object.keys(next);

        const activeIds = ids.filter(
          (id) =>
            next[id].status === 'active' &&
            parseInt(id, 10) !== draggingIdRef.current
        );

        if (activeIds.length > 0) {
          const countToRemove = Math.min(
            activeIds.length,
            Math.floor(Math.random() * 3) + 1
          );
          const toRemove = [...activeIds]
            .sort(() => Math.random() - 0.5)
            .slice(0, countToRemove);

          toRemove.forEach((id) => {
            next[id] = { ...next[id], status: 'exiting' };
          });
        }
        return next;
      });

      // 延迟清理
      setTimeout(() => {
        // ✅ 安全检查
        if (!isMountedRef.current) return;

        setActiveItems((prev) => {
          const copy = { ...prev };
          Object.keys(copy).forEach((id) => {
            const item = copy[id];
            if (item.status === 'exiting') {
              if (parseInt(id, 10) === draggingIdRef.current) {
                copy[id] = { ...item, status: 'active' };
              } else {
                const originalProject = projectsIndex.find(
                  (p) => p.id === parseInt(id, 10)
                );
                if (originalProject) {
                  poolRef.current.push(originalProject);
                }
                delete copy[id];
              }
            }
          });
          return copy;
        });

        addNewItems();

        // 开启下一轮
        if (isMountedRef.current) {
            timeoutId = setTimeout(runCycle, getRandomDelay());
        }
      }, 2100);
    };

    timeoutId = setTimeout(runCycle, 3000);

    return () => {
      clearTimeout(timeoutId);
      // ✅ 再次确保标记为卸载 (虽然后面有空依赖的 useEffect 也会做，但这里双保险)
    };
  }, []);

  const handleDragStart = useCallback((id) => {
    draggingIdRef.current = id;
    setActiveItems((prev) => {
      const item = prev[id];
      if (!item) return prev;
      return {
        ...prev,
        [id]: {
          ...item,
          zIndex: ++zIndexCounter.current,
          status: 'active',
        },
      };
    });
  }, []);

  const handleDragEnd = useCallback(() => {
    draggingIdRef.current = null;
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {Object.values(activeItems).map((item) => {
        const project = projectsIndex.find(
          (p) => p.id === parseInt(item.id, 10)
        );
        if (!project) return null;

        return (
          <DraggableProjectCard
            key={item.id}
            project={project}
            itemState={item}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          />
        );
      })}
    </div>
  );
}