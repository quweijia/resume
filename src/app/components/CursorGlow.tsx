import { useEffect, useRef } from "react";

export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });
  const raf = useRef<number>(0);
  // 新增：记录是否在 Hero 区域内
  const isInHero = useRef(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    // 👇 监听鼠标进入 Hero → 显示自定义光标
    const handleEnterHero = () => {
      isInHero.current = true;
      document.documentElement.style.cursor = "none";
      document.body.style.cursor = "none";
    };

    // 👇 监听鼠标离开 Hero → 恢复默认箭头
    const handleLeaveHero = () => {
      isInHero.current = false;
      document.documentElement.style.cursor = "default";
      document.body.style.cursor = "default";
    };

    const animate = () => {
      ringPos.current.x +=
        (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y +=
        (pos.current.y - ringPos.current.y) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
        // 不在 Hero 就隐藏小点
        dotRef.current.style.opacity = isInHero.current
          ? "1"
          : "0";
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`;
        // 不在 Hero 就隐藏圆环
        ringRef.current.style.opacity = isInHero.current
          ? "1"
          : "0";
      }

      raf.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    raf.current = requestAnimationFrame(animate);

    // 👇 绑定 Hero 区域监听
    const hero = document.getElementById("hero");
    if (hero) {
      hero.addEventListener("mouseenter", handleEnterHero);
      hero.addEventListener("mouseleave", handleLeaveHero);
    }

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);

      if (hero) {
        hero.removeEventListener("mouseenter", handleEnterHero);
        hero.removeEventListener("mouseleave", handleLeaveHero);
      }

      // 清理时恢复默认鼠标
      document.documentElement.style.cursor = "default";
      document.body.style.cursor = "default";
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[-9999] transition-opacity duration-200"
        style={{
          background: "#00f0c8",
          boxShadow:
            "0 0 8px rgba(0,240,200,0.9), 0 0 20px rgba(0,240,200,0.4)",
          willChange: "transform",
          opacity: 0, // 默认隐藏
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[-9998] transition-opacity duration-200"
        style={{
          border: "1px solid rgba(0,240,200,0.35)",
          willChange: "transform",
          opacity: 0, // 默认隐藏
        }}
      />
    </>
  );
}