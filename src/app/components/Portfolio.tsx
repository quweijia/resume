import { useState, useRef, useEffect } from "react";
import {
  X,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { useTheme } from "./ThemeContext";

// ==========================
// 滚动淡入动画工具函数
// 功能：元素滚动到屏幕可视区域时，自动执行 淡入+上移 动画
// 参数：delay=动画延迟时间，单位毫秒
// ==========================
function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    // 避免重复触发
    if (vis) return;

    // 监听元素是否进入视口
    const ob = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !vis) {
          // 延迟后触发显示动画
          setTimeout(() => setVis(true), delay);
          ob.disconnect(); // 动画执行后停止监听，优化性能
        }
      },
      { threshold: 0.04 }, // 元素露出4%就触发动画
    );
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, [delay, vis]);

  return { ref, vis };
}
// ==========================
// 卡片顶部 SVG 装饰背景（4种风格）
// 作用：项目卡片的视觉装饰图形，匹配不同项目类型
// ==========================
// 1. 城市路线风格背景（出行类项目）
function BgCity({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 560 320"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="c1" cx="65%" cy="35%" r="65%">
          <stop
            offset="0%"
            stopColor={color}
            stopOpacity="0.22"
          />
          <stop
            offset="100%"
            stopColor={color}
            stopOpacity="0"
          />
        </radialGradient>
        <filter id="gf1">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="560" height="320" fill="url(#c1)" />
      {[40, 100, 160, 220, 280, 340, 400, 460, 520].map((x) => (
        <line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="320"
          stroke={color}
          strokeOpacity="0.05"
          strokeWidth="1"
        />
      ))}
      {[40, 85, 130, 175, 220, 270].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="560"
          y2={y}
          stroke={color}
          strokeOpacity="0.05"
          strokeWidth="1"
        />
      ))}
      <path
        d="M30 280 C110 210 200 170 290 155 S400 120 520 70"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeOpacity="0.6"
        strokeDasharray="9 6"
        filter="url(#gf1)"
      />
      <path
        d="M30 280 C120 250 220 235 320 225 S450 200 530 175"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.2"
        strokeDasharray="5 4"
      />
      {[
        [30, 280],
        [290, 155],
        [520, 70],
      ].map(([x, y], i) => (
        <g key={i} filter="url(#gf1)">
          <circle
            cx={x}
            cy={y}
            r="18"
            fill={color}
            fillOpacity="0.08"
            stroke={color}
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <circle
            cx={x}
            cy={y}
            r="5.5"
            fill={color}
            fillOpacity="0.9"
          />
        </g>
      ))}
      <rect
        x="350"
        y="60"
        width="55"
        height="96"
        rx="10"
        fill="none"
        stroke={color}
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <rect
        x="356"
        y="68"
        width="43"
        height="70"
        rx="4"
        fill={color}
        fillOpacity="0.04"
      />
      {[73, 81, 89, 97, 105, 113, 121].map((y) => (
        <rect
          key={y}
          x="360"
          y={y}
          width={y % 16 === 1 ? 34 : 24}
          height="4"
          rx="2"
          fill={color}
          fillOpacity="0.1"
        />
      ))}
      <circle
        cx="80"
        cy="60"
        r="38"
        fill="none"
        stroke={color}
        strokeOpacity="0.06"
        strokeWidth="20"
      />
      <circle
        cx="490"
        cy="260"
        r="50"
        fill="none"
        stroke={color}
        strokeOpacity="0.05"
        strokeWidth="28"
      />
    </svg>
  );
}

// 2. 数据柱状图风格背景（数据类项目）
function BgData({ color }: { color: string }) {
  const bars = [
    0.52, 0.78, 0.43, 0.91, 0.35, 0.68, 0.95, 0.52, 0.74, 0.6,
    0.87, 0.41, 0.76, 0.55,
  ];
  return (
    <svg
      viewBox="0 0 560 320"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="c2" cx="50%" cy="25%" r="70%">
          <stop
            offset="0%"
            stopColor={color}
            stopOpacity="0.18"
          />
          <stop
            offset="100%"
            stopColor={color}
            stopOpacity="0"
          />
        </radialGradient>
        <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={color}
            stopOpacity="0.75"
          />
          <stop
            offset="100%"
            stopColor={color}
            stopOpacity="0.1"
          />
        </linearGradient>
        <filter id="gf2">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="560" height="320" fill="url(#c2)" />
      {bars.map((v, i) => {
        const h = v * 200,
          bx = 26 + i * 38,
          by = 285 - h;
        return (
          <g key={i}>
            <rect
              x={bx}
              y={by}
              width="26"
              height={h}
              rx="3"
              fill="url(#bg2)"
            />
            <rect
              x={bx}
              y={by}
              width="26"
              height="5"
              rx="2.5"
              fill={color}
              filter="url(#gf2)"
            />
          </g>
        );
      })}
      <polyline
        points={bars
          .map((v, i) => `${39 + i * 38},${285 - v * 200}`)
          .join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeOpacity="0.45"
      />
      <line
        x1="22"
        y1="285"
        x2="545"
        y2="285"
        stroke={color}
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      {[80, 160].map((y) => (
        <line
          key={y}
          x1="22"
          y1={285 - y}
          x2="545"
          y2={285 - y}
          stroke={color}
          strokeOpacity="0.05"
          strokeWidth="1"
        />
      ))}
      <rect
        x="420"
        y="30"
        width="120"
        height="65"
        rx="8"
        fill={color}
        fillOpacity="0.06"
        stroke={color}
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <rect
        x="430"
        y="40"
        width="60"
        height="6"
        rx="3"
        fill={color}
        fillOpacity="0.2"
      />
      <rect
        x="430"
        y="52"
        width="96"
        height="14"
        rx="3"
        fill={color}
        fillOpacity="0.1"
      />
      <rect
        x="430"
        y="72"
        width="48"
        height="5"
        rx="2.5"
        fill={color}
        fillOpacity="0.08"
      />
    </svg>
  );
}

// 3. 网络节点风格背景（协作类项目）
function BgNet({ color }: { color: string }) {
  const nodes: [number, number][] = [
    [280, 155],
    [180, 85],
    [380, 85],
    [140, 210],
    [420, 210],
    [215, 42],
    [345, 42],
  ];
  return (
    <svg
      viewBox="0 0 560 320"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="c3" cx="50%" cy="48%" r="58%">
          <stop
            offset="0%"
            stopColor={color}
            stopOpacity="0.18"
          />
          <stop
            offset="100%"
            stopColor={color}
            stopOpacity="0"
          />
        </radialGradient>
        <filter id="gf3">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="560" height="320" fill="url(#c3)" />
      {nodes.slice(1).map(([x, y], i) => (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={280}
          y2={155}
          stroke={color}
          strokeOpacity="0.18"
          strokeWidth="1.3"
          strokeDasharray="5 4"
        />
      ))}
      <line
        x1={180}
        y1={85}
        x2={140}
        y2={210}
        stroke={color}
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      <line
        x1={380}
        y1={85}
        x2={420}
        y2={210}
        stroke={color}
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      <line
        x1={215}
        y1={42}
        x2={180}
        y2={85}
        stroke={color}
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      <line
        x1={345}
        y1={42}
        x2={380}
        y2={85}
        stroke={color}
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      {[50, 78, 108].map((r) => (
        <circle
          key={r}
          cx={280}
          cy={155}
          r={r}
          fill="none"
          stroke={color}
          strokeOpacity={(0.1 / r) * 40}
          strokeWidth="1"
        />
      ))}
      {nodes.map(([cx, cy], i) => (
        <g key={i} filter="url(#gf3)">
          <circle
            cx={cx}
            cy={cy}
            r={i === 0 ? 22 : 14}
            fill={color}
            fillOpacity={i === 0 ? 0.12 : 0.07}
            stroke={color}
            strokeOpacity={i === 0 ? 0.45 : 0.22}
            strokeWidth="1.5"
          />
          <circle
            cx={cx}
            cy={cy}
            r={i === 0 ? 6 : 3.5}
            fill={color}
            fillOpacity="0.9"
          />
        </g>
      ))}
      <rect
        x="420"
        y="24"
        width="116"
        height="40"
        rx="7"
        fill={color}
        fillOpacity="0.06"
        stroke={color}
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      <rect
        x="430"
        y="32"
        width="72"
        height="6"
        rx="3"
        fill={color}
        fillOpacity="0.22"
      />
      <rect
        x="430"
        y="44"
        width="48"
        height="5"
        rx="2.5"
        fill={color}
        fillOpacity="0.12"
      />
    </svg>
  );
}

// 4. 生态圆环风格背景（电商/品牌类项目）
function BgEco({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 560 320"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="c4" cx="40%" cy="50%" r="65%">
          <stop
            offset="0%"
            stopColor={color}
            stopOpacity="0.18"
          />
          <stop
            offset="100%"
            stopColor={color}
            stopOpacity="0"
          />
        </radialGradient>
        <filter id="gf4">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="560" height="320" fill="url(#c4)" />
      {[
        [150, 150, 80],
        [300, 120, 55],
        [230, 220, 45],
        [410, 200, 62],
        [100, 250, 38],
        [460, 100, 35],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill={color}
          fillOpacity={0.04 + i * 0.01}
          stroke={color}
          strokeOpacity={0.1 + i * 0.02}
          strokeWidth="1.5"
        />
      ))}
      <path
        d="M185 155 C145 105 115 82 165 50 C215 18 268 48 290 100 C312 152 270 182 228 182 C186 182 185 155 185 155Z"
        fill={color}
        fillOpacity="0.08"
        stroke={color}
        strokeOpacity="0.22"
        strokeWidth="1.5"
        filter="url(#gf4)"
      />
      <circle
        cx={430}
        cy={160}
        r={62}
        fill="none"
        stroke={color}
        strokeOpacity="0.08"
        strokeWidth="22"
      />
      <circle
        cx={430}
        cy={160}
        r={62}
        fill="none"
        stroke={color}
        strokeOpacity="0.5"
        strokeWidth="3"
        strokeDasharray="272 120"
        strokeDashoffset="0"
        filter="url(#gf4)"
      />
      <circle
        cx={430}
        cy={160}
        r={7}
        fill={color}
        fillOpacity="0.9"
        filter="url(#gf4)"
      />
      {[
        [250, 60],
        [310, 60],
      ].map(({ 0: x, 1: y }, i) => (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width="50"
            height="88"
            rx="9"
            fill="none"
            stroke={color}
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <rect
            x={x + 4}
            y={y + 8}
            width="42"
            height="64"
            rx="3"
            fill={color}
            fillOpacity="0.04"
          />
          {[14, 22, 30, 38, 46, 54, 62].map((dy) => (
            <rect
              key={dy}
              x={x + 8}
              y={y + dy}
              width={dy === 14 ? 30 : 22}
              height="4"
              rx="2"
              fill={color}
              fillOpacity="0.1"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

// ==========================
// 🔥 UI 核心修改区：项目数据配置
// 所有项目的标题、颜色、标签、描述、数据都在这里修改
// 4个项目对应页面4张卡片
// ==========================
const items = [
  {
    id: 1,
    color: "#7c6ff7", // 项目主题色（卡片/边框/发光）
    Bg: BgData, // 绑定的SVG背景样式
    coverImg: "https://images.unsplash.com/photo-1616861771635-49063a4636ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBjb21wb25lbnQlMjBsaWJyYXJ5fGVufDF8fHx8MTc3NDk2MTUyN3ww&ixlib=rb-4.1.0&q=80&w=1080", // 作品封面图
    year: "2023", // 项目年份
    num: "01", // 项目编号
    title: "企业 PC 端原子组件库", // 项目主标题
    sub: "Enterprise Design System", // 副标题
    tags: ["PC 端", "设计系统", "原子组件", "Figma"], // 标签
    role: "Design System Lead", // 负责角色
    metric: "复用率 91%", // 卡片右上角核心数据
    tools: ["Figma", "Storybook", "GitHub Copilot"], // 使用工具
    metrics: [
      "200+ 原子级组件规范",
      "跨产品线复用率 91%",
      "7 个产品线统一适配",
      "研发交付效率提升 2.4×",
    ], // 弹窗成果
    desc: "基于原子设计理论，从零搭建涵盖 200+ 组件、覆盖 7 个产品线的企业级 PC 端设计规范体系，支撑团队高效协同交付。", // 项目描述
    highlights: [
      "200+ 原子级组件规范",
      "跨产品线复用率 91%",
      "7 个产品线统一适配",
      "研发交付效率提升 2.4×",
    ], // 项目亮点
  },
  {
    id: 2,
    color: "#00f0c8",
    Bg: BgData,
    coverImg: "https://images.unsplash.com/photo-1761850167081-473019536383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZCUyMHNjcmVlbnxlbnwxfHx8fDE3NzQ4OTQ3NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2023",
    num: "02",
    title: "智慧园区可视化大屏",
    sub: "Smart Park Visual Dashboard",
    tags: ["大屏端", "数据可视化", "智慧园区", "GIS"],
    role: "UX Designer · Data Visualization",
    metric: "响应时延 < 100ms",
    tools: ["Figma", "D3.js", "Three.js"],
    metrics: [
      "15+ 实时数据模块",
      "GIS 三维园区渲染",
      "响应时延 < 100ms",
      "管理决策效率提升 60%",
    ],
    desc: "面向智慧园区管理中心的实时数据可视化大屏，集成 GIS 地图、能耗监控、安防告警、人流热力等多维数据实时呈现。",
    highlights: [
      "15+ 实时数据模块",
      "GIS 三维园区渲染",
      "响应时延 < 100ms",
      "管理决策效率提升 60%",
    ],
  },
  {
    id: 3,
    color: "#f472b6",
    Bg: BgCity,
    coverImg: "https://images.unsplash.com/photo-1761824149479-e303327efc59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBjaXR5JTIwc2VydmljZXxlbnwxfHx8fDE3NzQ5NjE1Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2022",
    num: "03",
    title: "爱城市网 App",
    sub: "iCity — Urban Service App",
    tags: ["iOS", "Android", "政务服务", "民生出行"],
    role: "Lead UI/UX · Product Design",
    metric: "月活用户 120 万+",
    tools: ["Figma", "Principle", "Midjourney"],
    metrics: [
      "40+ 核心功能页面",
      "App Store 编辑推荐",
      "月活用户 120 万+",
      "用户满意度 4.8/5.0",
    ],
    desc: "面向城市居民的一站式政务与生活服务 App，整合出行、缴费、社保、社区治理等 40+ 功能，以 AI 个性化推荐降低使用门槛。",
    highlights: [
      "40+ 核心功能页面",
      "App Store 编辑推荐",
      "月活用户 120 万+",
      "用户满意度 4.8/5.0",
    ],
  },
  {
    id: 4,
    color: "#00f0c8",
    Bg: BgEco,
    coverImg: "https://images.unsplash.com/photo-1760008486593-a85315610136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwbGFuZGluZyUyMHBhZ2V8ZW58MXx8fHwxNzc0OTYxNTI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2023",
    num: "04",
    title: "产品官网",
    sub: "Product Official Website",
    tags: ["Web", "品牌官网", "响应式", "动效"],
    role: "UI Designer · Motion",
    metric: "转化率提升 38%",
    tools: ["Figma", "Framer", "After Effects"],
    metrics: [
      "100% 响应式适配",
      "LCP < 1.2s 加载性能",
      "品牌视觉统一升级",
      "转化率提升 38%",
    ],
    desc: "企业品牌官网全链路设计，从信息架构、视觉风格到动效规范落地，传递科技品牌调性，转化率提升显著。",
    highlights: [
      "100% 响应式适配",
      "LCP < 1.2s 加载性能",
      "品牌视觉统一升级",
      "转化率提升 38%",
    ],
  },
  {
    id: 5,
    color: "#34d399",
    Bg: BgData,
    coverImg: "https://images.unsplash.com/photo-1766853107796-9d79ce6bb5fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmVyZ3klMjBjYXJib24lMjBtb25pdG9yaW5nJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDk2MTUyOHww&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2022",
    num: "05",
    title: "省政府能碳管控平台",
    sub: "Energy & Carbon Gov Platform",
    tags: ["大屏端", "政府平台", "能源管控", "碳中和"],
    role: "UX Designer · Data Visualization",
    metric: "政府验收评分 9.6/10",
    tools: ["Figma", "D3.js", "ECharts"],
    metrics: [
      "覆盖全省重点企业监控",
      "多维碳排实时看板",
      "预警响应机制设计",
      "政府验收评分 9.6/10",
    ],
    desc: "面向省政府机关的能碳双控管理大屏，实时监控全省重点企业能耗与碳排数据，支撑节能减排政策执行与预警决策。",
    highlights: [
      "覆盖全省重点企业监控",
      "多维碳排实时看板",
      "预警响应机制设计",
      "政府验收评分 9.6/10",
    ],
  },
  {
    id: 6,
    color: "#FE952C",
    Bg: BgNet,
    coverImg: "https://images.unsplash.com/photo-1623414686230-2d74a4d73cd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBtb2JpbGUlMjB3b3JrZmxvdyUyMGFwcHxlbnwxfHx8fDE3NzQ5NjE1Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2022",
    num: "06",
    title: "历城控股 OA 移动端",
    sub: "Licheng OA — Mobile",
    tags: ["iOS", "Android", "OA办公", "企业移动"],
    role: "UX Designer · Interaction",
    metric: "审批流程缩减 62%",
    tools: ["Figma", "Principle"],
    metrics: [
      "审批流程缩减 62%",
      "消息通知到达率 99%",
      "移动端 DAU 提升 3.2×",
      "员工满意度大幅提升",
    ],
    desc: "历城控股集团 OA 办公系统移动端全新改版，重构审批流程与消息体系，将平均审批操作步骤从 8 步压缩至 3 步。",
    highlights: [
      "审批流程缩减 62%",
      "消息通知到达率 99%",
      "移动端 DAU 提升 3.2×",
      "员工满意度大幅提升",
    ],
  },
  {
    id: 7,
    color: "#7c6ff7",
    Bg: BgData,
    coverImg: "https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnByaXNlJTIwZGVza3RvcCUyMHNvZnR3YXJlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDk2MTYwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2022",
    num: "07",
    title: "历城控股 OA PC 端",
    sub: "Licheng OA — Desktop",
    tags: ["PC 端", "OA办公", "企业系统", "B 端"],
    role: "Product Designer · UX Lead",
    metric: "系统使用时长 +55%",
    tools: ["Figma", "Storybook"],
    metrics: [
      "信息架构全面重构",
      "工作流可视化编排",
      "权限体系设计落地",
      "系统使用时长 +55%",
    ],
    desc: "历城控股集团 OA 办公系统 PC 端全面升级，统一信息架构与视觉语言，支持工作流自定义配置与跨部门协作。",
    highlights: [
      "信息架构全面重构",
      "工作流可视化编排",
      "权限体系设计落地",
      "系统使用时长 +55%",
    ],
  },
];

// ==========================
// 项目详情弹窗组件
// 功能：点击卡片 → 弹出全屏详情页
// 包含：SVG背景、标题、描述、工具、成果、亮点
// ==========================
function Modal({
  item,
  onClose,
}: {
  item: (typeof items)[0] | null;
  onClose: () => void;
}) {
  // 弹窗打开时，禁止页面滚动
  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  if (!item) return null;
  const Bg = item.Bg;

  return (
    // 弹窗遮罩层：全屏半透明黑色背景
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{
        background: "rgba(0,0,0,0.88)",
        backdropFilter: "blur(16px)",
      }}
      onClick={onClose}
    >
      {/* 弹窗主体卡片 */}
      <div
        className="relative w-full sm:max-w-lg max-h-[94vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl"
        style={{
          background: "#0c0c18",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: `0 0 100px ${item.color}14`, // 主题色发光阴影
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 弹窗顶部视觉区域：SVG背景 + 渐变遮罩 */}
        <div className="relative h-52 overflow-hidden rounded-t-3xl sm:rounded-t-3xl">
          <Bg color={item.color} />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg,transparent 40%,#0c0c18 100%)",
            }}
          />
          {/* 顶部工具栏：年份标签 + 关闭按钮 */}
          <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
            <span
              className="text-xs px-2.5 py-1 rounded-lg"
              style={{
                background: "rgba(0,0,0,0.7)",
                border: `1px solid ${item.color}22`,
                color: item.color,
                backdropFilter: "blur(8px)",
              }}
            >
              {item.year}
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(0,0,0,0.65)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.65)",
                backdropFilter: "blur(8px)",
              }}
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* 弹窗文字内容区域 */}
        <div className="px-7 pb-8">
          <div className="flex items-start justify-between gap-3 mb-1">
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                color: "#f0f4f8",
              }}
            >
              {item.title}
            </h3>
            <span
              style={{
                fontSize: "2rem",
                fontWeight: 900,
                color: `${item.color}20`,
                lineHeight: 1,
              }}
            >
              {item.num}
            </span>
          </div>
          <p
            className="text-sm mb-1"
            style={{ color: item.color }}
          >
            {item.sub}
          </p>
          <p
            className="text-xs mb-5"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            {item.role}
          </p>
          <p
            className="mb-5"
            style={{
              fontSize: "0.875rem",
              color: "rgba(255,255,255,0.48)",
              lineHeight: 1.85,
            }}
          >
            {item.desc}
          </p>

          {/* 双列布局：左侧工具标签 / 右侧成果数据 */}
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <p
                className="text-xs mb-2 tracking-wider"
                style={{
                  color: "rgba(255,255,255,0.2)",
                  letterSpacing: "0.12em",
                }}
              >
                TOOLS
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.tools.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 text-xs rounded"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border:
                        "1px solid rgba(255,255,255,0.07)",
                      color: "rgba(255,255,255,0.42)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p
                className="text-xs mb-2 tracking-wider"
                style={{
                  color: "rgba(255,255,255,0.2)",
                  letterSpacing: "0.12em",
                }}
              >
                RESULTS
              </p>
              {item.metrics.map((m) => (
                <div
                  key={m}
                  className="flex items-center gap-2 mb-1.5"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{
                      background: item.color,
                      boxShadow: `0 0 5px ${item.color}`,
                    }}
                  />
                  <span
                    className="text-sm"
                    style={{ color: "rgba(255,255,255,0.48)" }}
                  >
                    {m}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 项目亮点模块（AI 标识） */}
          <div
            className="rounded-xl p-4"
            style={{
              background: `${item.color}07`,
              border: `1px solid ${item.color}16`,
            }}
          >
            <div
              className="flex items-center gap-2 mb-3"
              style={{ color: item.color }}
            >
              <Sparkles size={12} />
              <span
                className="text-xs tracking-wider"
                style={{
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                }}
              >
                HIGHLIGHTS
              </span>
            </div>
            {item.highlights.map((h) => (
              <div
                key={h}
                className="flex items-start gap-2.5 mb-2"
              >
                <ArrowRight
                  size={11}
                  className="mt-0.5 shrink-0"
                  style={{ color: item.color }}
                />
                <span
                  style={{
                    fontSize: "0.8125rem",
                    color: "rgba(255,255,255,0.48)",
                    lineHeight: 1.7,
                  }}
                >
                  {h}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================
// 项目卡片组件（页面展示的小卡片）
// 交互：鼠标悬停 → 3D倾斜、放大、发光、显示查看按钮
// ==========================
function Card({
  item,
  tall,
  onOpen,
}: {
  item: (typeof items)[0];
  tall?: boolean;
  onOpen: () => void;
}) {
  const [hov, setHov] = useState(false); // 鼠标悬停状态
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 }); // 3D倾斜角度
  const Bg = item.Bg;

  // 鼠标移动时，卡片跟随鼠标倾斜（3D交互）
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 5, y: x * 7 });
  };

  return (
    // 卡片主体：深色背景 + 边框 + 3D动画
    <div
      ref={ref}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        border: hov
          ? `1px solid ${item.color}30`
          : "1px solid rgba(255,255,255,0.06)", // 悬停变主题色边框
        transform: hov
          ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.015)`
          : "perspective(900px) rotateX(0) rotateY(0) scale(1)", // 3D倾斜+放大
        transition: hov
          ? "transform 0.1s ease-out,border-color 0.2s,box-shadow 0.2s"
          : "transform 0.55s ease-out,border-color 0.2s",
        boxShadow: hov
          ? `0 20px 60px rgba(0,0,0,0.5), 0 0 50px ${item.color}08` // 悬停发光阴影
          : "none",
        background: "#0e0e1a",
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => {
        setHov(false);
        setTilt({ x: 0, y: 0 });
      }}
      onClick={onOpen}
    >
      {/* 卡片顶部视觉区：SVG背景 + 年份标签 + 悬停按钮 */}
      <div
        className="relative overflow-hidden"
        style={{ height: tall ? 300 : 220 }} // 高卡片/普通卡片高度
      >
        {/* 封面图片 - 16:9 比例 */}
        {item.coverImg && (
          <img
            src={item.coverImg}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              opacity: 0.85,
            }}
          />
        )}
        {/* SVG 背景作为后备 */}
        {!item.coverImg && <Bg color={item.color} />}
        {/* 渐变遮罩：让底部文字更清晰 */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg,transparent 0%,rgba(14,14,26,0.2) 60%,#0e0e1a 100%)",
          }}
        />
        {/* 年份标签 */}
        <div className="absolute top-4 left-4">
          <span
            className="text-xs px-2.5 py-1 rounded-lg"
            style={{
              background: "rgba(14,14,26,0.8)",
              border: `1px solid ${item.color}22`,
              color: item.color,
              backdropFilter: "blur(8px)",
            }}
          >
            {item.year}
          </span>
        </div>
        {/* 悬停显示：查看案例按钮 */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            opacity: hov ? 1 : 0,
            transition: "opacity 0.25s",
            background: "rgba(14,14,26,0.28)",
            backdropFilter: hov ? "blur(2px)" : "none",
          }}
        >
          <div
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm"
            style={{
              background: item.color,
              color: "#05050a",
              fontWeight: 700,
              boxShadow: `0 0 32px ${item.color}60`,
            }}
          >
            <ExternalLink size={13} /> 查看案例
          </div>
        </div>
      </div>

      {/* 卡片底部信息区：标题、标签、数据 */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: `${item.color}50`,
                  letterSpacing: "0.08em",
                }}
              >
                {item.num}
              </span>
              <h3
                style={{
                  fontSize: "0.9375rem",
                  fontWeight: 700,
                  color: "#f0f4f8",
                }}
              >
                {item.title}
              </h3>
            </div>
            <p
              className="text-xs"
              style={{ color: item.color, opacity: 0.75 }}
            >
              {item.sub}
            </p>
          </div>
          {/* 核心数据标签 */}
          <span
            className="shrink-0 text-xs px-2.5 py-1 rounded-lg"
            style={{
              background: `${item.color}12`,
              border: `1px solid ${item.color}22`,
              color: item.color,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            {item.metric}
          </span>
        </div>
        {/* 项目标签 */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {item.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================
// 页面主组件：精选作品 Portfolio
// 布局：深色背景 + 标题区 + Bento网格卡片布局
// ==========================
export function Portfolio() {
  const [sel, setSel] = useState<(typeof items)[0] | null>(
    null,
  );
  const { ref, vis } = useReveal(0);
  const { theme } = useTheme();

  return (
    <>
      <section
        id="portfolio"
        ref={ref}
        className="relative overflow-hidden"
        style={{
          background: "var(--bg)",
          padding: "80px 0 140px",
        }}
      >
        {/* 顶部装饰渐变线 */}
        <div
          className="absolute inset-x-0 top-0 h-px pointer-events-none"
          style={{
            background:
              `linear-gradient(90deg,transparent 10%,${theme.purple}33 50%,transparent 90%)`,
          }}
        />

        {/* 背景超大装饰文字：WORKS */}
        <div
          className="absolute right-0 bottom-0 select-none pointer-events-none overflow-hidden"
          style={{
            fontSize: "clamp(50px,16vw,200px)",
            fontWeight: 900,
            lineHeight: 1,
            color: "rgba(255,255,255,0.015)",
            letterSpacing: "0.05em",
          }}
        >
          WORKS
        </div>

        {/* 内容容器：居中对齐，左右留白 */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          {/* 标题区域：左侧大标题 + 右侧描述 */}
          <div
            className="flex flex-col lg:flex-row lg:items-end gap-8 mb-20 transition-all duration-700"
            style={{
              opacity: vis ? 1 : 0,
              transform: vis
                ? "translateY(0)"
                : "translateY(30px)",
            }}
          >
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-5">
                <span
                  className="text-xm tracking-widest"
                  style={{
                    color: theme.purple,
                    letterSpacing: "0.2em",
                    fontWeight: 600,
                  }}
                >
                  SELECTED WORKS
                </span>
                <div
                  className="flex-1 h-px"
                  style={{
                    background:
                      `linear-gradient(90deg,${theme.purple}4d,transparent)`,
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
                其他精选作品
              </h2>
            </div>
            <div className="lg:max-w-xs">
              <p
                style={{
                  fontSize: "0.9375rem",
                  color: "rgba(255,255,255,0.28)",
                  lineHeight: 1.85,
                }}
              >
                点击任意卡片查看完整案例
                <br />
                设计过程 · 关键数据 · AI 应用
              </p>
            </div>
          </div>

          {/* 🔥 核心布局：Bento 便当盒网格
              桌面端12列，卡片错落排布
              移动端自动单列
          */}
          <div className="grid lg:grid-cols-12 gap-4">
            {/* 卡片1：占7列（大卡片） */}
            <div
              className="lg:col-span-7 transition-all duration-700"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis
                  ? "translateY(0)"
                  : "translateY(28px)",
                transitionDelay: "60ms",
              }}
            >
              <Card
                item={items[0]}
                tall
                onOpen={() => setSel(items[0])}
              />
            </div>
            {/* 卡片2：占5列（大卡片） */}
            <div
              className="lg:col-span-5 transition-all duration-700"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis
                  ? "translateY(0)"
                  : "translateY(28px)",
                transitionDelay: "130ms",
              }}
            >
              <Card
                item={items[1]}
                tall
                onOpen={() => setSel(items[1])}
              />
            </div>
            {/* 卡片3：占6列 */}
            <div
              className="lg:col-span-6 transition-all duration-700"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis
                  ? "translateY(0)"
                  : "translateY(28px)",
                transitionDelay: "200ms",
              }}
            >
              <Card
                item={items[2]}
                onOpen={() => setSel(items[2])}
              />
            </div>
            {/* 卡片4：占6列 */}
            <div
              className="lg:col-span-6 transition-all duration-700"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis
                  ? "translateY(0)"
                  : "translateY(28px)",
                transitionDelay: "260ms",
              }}
            >
              <Card
                item={items[3]}
                onOpen={() => setSel(items[3])}
              />
            </div>
            {/* 卡片5：占4列 */}
            <div
              className="lg:col-span-4 transition-all duration-700"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis
                  ? "translateY(0)"
                  : "translateY(28px)",
                transitionDelay: "320ms",
              }}
            >
              <Card
                item={items[4]}
                onOpen={() => setSel(items[4])}
              />
            </div>
            {/* 卡片6：占4列 */}
            <div
              className="lg:col-span-4 transition-all duration-700"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis
                  ? "translateY(0)"
                  : "translateY(28px)",
                transitionDelay: "380ms",
              }}
            >
              <Card
                item={items[5]}
                onOpen={() => setSel(items[5])}
              />
            </div>
            {/* 卡片7：占4列 */}
            <div
              className="lg:col-span-4 transition-all duration-700"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis
                  ? "translateY(0)"
                  : "translateY(28px)",
                transitionDelay: "440ms",
              }}
            >
              <Card
                item={items[6]}
                onOpen={() => setSel(items[6])}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 渲染详情弹窗 */}
      <Modal item={sel} onClose={() => setSel(null)} />
    </>
  );
}