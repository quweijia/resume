import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeContext";

/* ==============================
   滚动显示动画钩子：元素滚到屏幕里，就显示出来
============================== */
function useReveal(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null); // 绑定要监控的元素
  const [vis, setVis] = useState(false); // 控制元素是否可见

  // 监听元素是否进入可视区域
  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => {
        // 元素可见 → 显示，并且停止监听
        if (e.isIntersecting) {
          setVis(true);
          ob.disconnect();
        }
      },
      { threshold },
    );

    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, [threshold]);

  return { ref, vis }; // 返回元素绑定和可见状态
}

/* ==============================
   带动画的进度条组件：技能百分比进度条
============================== */
function ProgressBar({
  pct,
  color,
  delay = 0,
  light = false,
}: {
  pct: number;
  color: string;
  delay?: number;
  light?: boolean;
}) {
  const [w, setW] = useState(0); // 进度条宽度
  const r = useRef<HTMLDivElement>(null);

  // 滚到可视区域 → 延迟后加载进度条
  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setW(pct), delay);
          ob.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (r.current) ob.observe(r.current);
    return () => ob.disconnect();
  }, [pct, delay]);

  return (
    // 进度条外层背景
    <div
      ref={r}
      className="relative h-[6px] rounded-full"
      style={{
        background: light
          ? "rgba(0,0,0,0.08)"
          : "rgba(255,255,255,0.06)",
      }}
    >
      {/* 进度条填充条：带动画宽度变化 */}
      <div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          width: `${w}%`,
          // 宽度动画：1.6秒平滑过渡
          transition: `width 1.6s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          background: `linear-gradient(90deg,${color}60,${color})`,
          boxShadow: light
            ? "none"
            : `0 0 12px ${color}80, 0 0 4px ${color}`,
        }}
      />

      {/* 进度条顶端的发光小圆点 */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          left: `${w}%`,
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 0 3px ${color}30, 0 0 14px 4px ${color}90, 0 0 28px 8px ${color}40`,
          transition: `left 1.6s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          opacity: w > 0 ? 1 : 0,
        }}
      />
    </div>
  );
}

/* ==============================
   单行技能展示组件：编号+分类+进度条+工具标签
============================== */
function CapBand({
  num,
  cat,
  sub,
  pct,
  color,
  tools,
  idx,
}: {
  num: string;
  cat: string;
  sub: string;
  pct: number;
  color: string;
  tools: string[];
  idx: number;
}) {
  const [hov, setHov] = useState(false); // 鼠标悬浮状态
  const [count, setCount] = useState(0); // 滚动的百分比数字
  const r = useRef<HTMLDivElement>(null);

  // 滚到可视区域 → 数字滚动动画
  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          // 按顺序延迟：第1个0ms，第2个120ms...
          setTimeout(() => {
            let v = 0;
            // 每25ms更新一次数字，模拟滚动
            const iv = setInterval(() => {
              v = Math.min(v + pct / 50, pct);
              setCount(Math.round(v));
              if (v >= pct) clearInterval(iv);
            }, 25);
          }, idx * 120);
          ob.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (r.current) ob.observe(r.current);
    return () => ob.disconnect();
  }, [pct, idx]);

  return (
    <div
      ref={r}
      className="group relative py-7 transition-all duration-300"
      style={{ borderTop: "0px solid rgba(255,255,255,0.07)" }}
      // 鼠标悬浮/离开切换状态
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* 鼠标悬浮时的背景高亮 */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
        style={{ background: `${color}04` }}
      />

      <div className="relative flex flex-wrap items-start gap-0 lg:gap-0">
        {/* 左侧技能编号 */}
        <div className="shrink-0 w-8" style={{ paddingTop: 3 }}>
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              color: `${color}80`,
              letterSpacing: "0.12em",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {num}
          </span>
        </div>

        {/* 技能分类名称 + 副标题 */}
        <div className="shrink-0" style={{ width: 180 }}>
          <p
            style={{
              fontSize: "0.9375rem",
              fontWeight: 700,
              color: "#f0f4f8",
              lineHeight: 1.2,
            }}
          >
            {cat}
          </p>
          <p
            className="mt-1"
            style={{
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "0.04em",
            }}
          >
            {sub}
          </p>
        </div>

        {/* 右侧：进度条 + 百分比数字 + 工具标签 */}
        <div className="flex-1 flex flex-col gap-3 mt-2 min-w-[300px]">
          {/* 进度条 + 数字 */}
          <div className="flex items-center gap-5">
            <div className="flex-1">
              <ProgressBar
                pct={pct}
                color={color}
                delay={idx * 120}
              />
            </div>
            {/* 百分比数字：悬浮变色 */}
            <span
              style={{
                fontSize: "1.0625rem",
                fontWeight: 800,
                color: hov ? color : "rgba(255,255,255,0.45)",
                transition: "color 0.3s",
                minWidth: 38,
                textAlign: "right",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {count}
            </span>
          </div>

          {/* 工具标签：悬浮高亮 */}
          <div
            className="flex flex-wrap gap-1.5"
            style={{
              opacity: hov ? 1 : 0.4,
              transition: "opacity 0.3s",
            }}
          >
            {tools.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded text-xs transition-all duration-200"
                style={{
                  background: hov
                    ? `${color}10`
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${hov ? `${color}22` : "rgba(255,255,255,0.06)"}`,
                  color: hov ? color : "rgba(255,255,255,0.3)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==============================
   技能页面主组件：整合所有内容，渲染页面
============================== */
export function Skills() {
  // 调用滚动显示钩子，控制整个区域的入场动画
  const { ref: secRef, vis } = useReveal(0.04);
  const { theme } = useTheme();

  const bands = [
    {
      num: "01",
      cat: "UI / UX Design",
      sub: "Interface · Components · Interaction",
      pct: 96,
      color: theme.cyan,
      tools: [
        "Figma",
        "Principle",
        "Sketch",
        "Adobe XD",
        "Master Go",
        "Protopie",
        "Hype 4",
        "Framer",
      ],
    },
    {
      num: "02",
      cat: "AI Design Workflow",
      sub: "Generation · Prompting · Automation",
      pct: 90,
      color: theme.purple,
      tools: [
        "Copilot",
        "Pencil",
        "Vibma",
        "Stitch",
        "Stable Diffusion",
        "Comfy-UI",
        "Midjourney",
      ],
    },
    {
      num: "03",
      cat: "Visual & Motion",
      sub: "Identity · Logo · Illustration",
      pct: 86,
      color: theme.pink,
      tools: [
        "Photoshop",
        "Rive",
        "After Effects",
        "Lottie",
        "Spline",
        "Blender",
        "Illustrator",
      ],
    },
    {
      num: "04",
      cat: "Front-End Prototyping",
      sub: "Library · Prototype · Swift UI",
      pct: 82,
      color: "#34d399",
      tools: [
        "Axure",
        "Demo",
        "GIS",
        "Draw.io",
        "Xcode",
        "TRAE CN",
        "Cursor AI",
      ],
    },
    {
      num: "05",
      cat: "Presentation Event",
      sub: "Innovation · Typography · Communication",
      pct: 80,
      color: "#fb923c",
      tools: [
        "PowerPoint",
        "Keynote",
        "Launch Design",
        "Power BI",
        "Patent",
        "Knowledge Output",
      ],
    },
  ];

  return (
    <section
      id="skills"
      ref={secRef}
      className="relative overflow-hidden"
      style={{
        background: "var(--bg)",
        padding: "80px 0 0px",
      }}
    >
      {/* 背景超大文字：SKILLS（装饰用） */}
      <div
        className="absolute right-0 top-0 select-none pointer-events-none overflow-hidden hidden lg:block"
        style={{
          fontSize: "clamp(80px,16vw,200px)",
          fontWeight: 900,
          lineHeight: 1,
          color: "rgba(255,255,255,0.08)",
          letterSpacing: "0.05em",
        }}
      >
        SKILLS
      </div>

      {/* 页面内容容器：居中、最大宽度、内边距 */}
      <div className="max-w-7xl mx-auto relative z-10 px-[40px] py-[0px]">
        {/* 顶部标题区域：滚动显示动画 */}
        <div
          className="flex flex-col lg:flex-row lg:items-end gap-8 transition-all duration-700 mx-[0px] mt-[0px] mb-[32px]"
          style={{
            opacity: vis ? 1 : 0,
            transform: vis
              ? "translateY(0)"
              : "translateY(30px)",
          }}
        >
          <div className="flex-1">
            <div className="flex items-center gap-4 mx-[0px] mt-[0px] mb-[8px]">
              <span
                className="text-xm tracking-widest"
                style={{
                  color: theme.cyan,
                  letterSpacing: "0.2em",
                  fontWeight: 600,
                }}
              >
                CAPABILITIES
              </span>
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    `linear-gradient(90deg,${theme.cyan}33,transparent)`,
                }}
              />
            </div>
            <h2
              style={{
                fontSize: "clamp(2.0rem,5vw,3.0rem)",
                fontWeight: 900,
                color: "#f0f4f8",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              技能全景
            </h2>
          </div>
          <div className="lg:max-w-xs">
            <p
              style={{
                fontSize: "0.9375rem",
                color: "rgba(255,255,255,0.32)",
                lineHeight: 1.85,
              }}
            >
              10 年全栈设计积累
              <br />
              设计工具 × AI 能力 × 技术深度
              <br />
              三维协同，驱动端到端设计交付
            </p>
          </div>
        </div>

        {/* 渲染5个技能进度条 */}
        <div className="mb-20">
          {bands.map((b, i) => (
            <CapBand key={b.num} {...b} idx={i} />
          ))}
          {/* 底部分隔线 */}
          <div
            style={{
              borderTop: "0px solid rgba(255,255,255,0.07)",
            }}
          />
        </div>
      </div>
    </section>
  );
}