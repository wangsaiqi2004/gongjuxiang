import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { categories, tools, type Tool, type Category } from './data/tools';
import {
  Search, LayoutGrid, FileText, Image, Type, Heart, Code, Lock, Video,
  FileOutput, FileInput, FileType, FileType2, Sheet, Presentation, Combine, Split,
  ImageDown, ImagePlus, Scaling, Crop, Stamp, Sparkles, AppWindow, Eraser,
  Braces, Binary, Link, GitCompare, Hash, Replace,
  Activity, ArrowLeftRight, Palette, QrCode, KeyRound, Timer, Clock, Landmark,
  Regex, CalendarClock, Globe, AlarmClock, Send,
  Fingerprint, ShieldCheck, Shield, Key, LockKeyhole,
  Film, Music, MonitorDown, Scissors, Subtitles,
  Wrench, X, ArrowRight, Zap, TrendingUp, ChevronRight, Star,
  type LucideIcon,
} from 'lucide-react';
import { cn } from './utils/cn';

// ============ Icon Map ============
const iconMap: Record<string, LucideIcon> = {
  LayoutGrid, FileText, Image, Type, Heart, Code, Lock, Video,
  FileOutput, FileInput, FileType, FileType2, Sheet, Presentation, Combine, Split,
  ImageDown, ImagePlus, Scaling, Crop, Stamp, Sparkles, AppWindow, Eraser,
  Braces, Binary, Link, GitCompare, Hash, Replace,
  Activity, ArrowLeftRight, Palette, QrCode, KeyRound, Timer, Clock, Landmark,
  Regex, CalendarClock, Globe, AlarmClock, Send,
  Fingerprint, ShieldCheck, Shield, Key, LockKeyhole,
  Film, Music, MonitorDown, Scissors, Subtitles,
};
function getIcon(name: string): LucideIcon {
  return iconMap[name] || Wrench;
}

// ============ Apple spring configs ============
const spring = { type: 'spring' as const, stiffness: 300, damping: 30 };
const gentleSpring = { type: 'spring' as const, stiffness: 200, damping: 25 };
const softSpring = { type: 'spring' as const, stiffness: 150, damping: 20 };

// ============ Stagger container ============
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
};
const staggerItem = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { ...gentleSpring },
  },
};

// ============ 3D Tilt Card ============
function TiltCard({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ============ ToolCard ============
function ToolCard({ tool, onClick }: { tool: Tool; onClick: () => void }) {
  const Icon = getIcon(tool.icon);

  return (
    <motion.div variants={staggerItem} layout>
      <TiltCard
        onClick={onClick}
        className="group relative flex flex-col h-full rounded-[20px] border border-white/80 bg-white/70 backdrop-blur-xl p-5 cursor-pointer shine-effect"
      >
        <motion.div
          className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0))',
            boxShadow: '0 20px 60px -15px rgba(0,0,0,0.1), 0 10px 30px -10px rgba(0,0,0,0.05)',
          }}
        />

        {/* Tag */}
        {tool.tag && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...spring, delay: 0.2 }}
            className={cn(
              "absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide z-10",
              tool.tag === 'AI' && "bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700",
              tool.tag === '热门' && "bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700",
              tool.tag === '新' && "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700",
            )}
          >
            {tool.tag === 'AI' && <Zap className="w-3 h-3" />}
            {tool.tag === '热门' && <TrendingUp className="w-3 h-3" />}
            {tool.tag === '新' && <Sparkles className="w-3 h-3" />}
            {tool.tag}
          </motion.span>
        )}

        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: -3 }}
          whileTap={{ scale: 0.95 }}
          transition={spring}
          className={cn(
            "relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg z-10",
            tool.gradient
          )}
        >
          <Icon className="h-6 w-6 text-white" strokeWidth={1.8} />
          <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* Text */}
        <div className="mt-4 space-y-1.5 relative z-10">
          <h3 className="text-[15px] font-bold text-gray-900 leading-tight tracking-tight">
            {tool.name}
          </h3>
          <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2">
            {tool.description}
          </p>
        </div>

        {/* Bottom action */}
        <div className="mt-auto pt-4 flex items-center gap-1.5 relative z-10">
          <span className="text-[13px] font-semibold text-gray-400 group-hover:text-blue-500 transition-colors duration-300">
            立即使用
          </span>
          <motion.div
            className="text-gray-400 group-hover:text-blue-500 transition-colors duration-300"
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

// ============ Hero ============
function HeroSection({ totalTools }: { totalTools: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...softSpring, delay: 0.1 }}
      className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1d1d1f] via-[#2d2d30] to-[#1d1d1f] p-8 md:p-12 mb-10"
    >
      {/* Animated orbs — Apple-style */}
      <div className="absolute top-[-40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-500/30 to-purple-600/20 blur-[80px] float-slow" />
      <div className="absolute bottom-[-30%] left-[-5%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-pink-500/20 to-orange-500/15 blur-[60px] float-medium" />
      <div className="absolute top-[20%] left-[40%] w-[200px] h-[200px] rounded-full bg-gradient-to-br from-cyan-400/15 to-blue-500/10 blur-[40px] float-fast" />

      {/* Floating dots */}
      <motion.div
        animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[20%] right-[20%] w-2 h-2 rounded-full bg-blue-400/60"
      />
      <motion.div
        animate={{ y: [10, -15, 10], x: [5, -5, 5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[60%] right-[30%] w-1.5 h-1.5 rounded-full bg-purple-400/50"
      />
      <motion.div
        animate={{ y: [-8, 12, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] left-[60%] w-1 h-1 rounded-full bg-cyan-300/60"
      />

      <div className="relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...spring, delay: 0.3 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 py-1.5 mb-6 border border-white/10"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>
          <span className="text-[12px] font-semibold text-white/80 tracking-wide">全部工具免费可用</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.4 }}
          className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight"
        >
          你的全能
          <br />
          <span className="text-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            在线工具箱
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.5 }}
          className="text-white/50 text-[15px] md:text-[17px] leading-relaxed max-w-lg"
        >
          集合{' '}
          <span className="text-white/90 font-bold">{totalTools}+</span>{' '}
          款实用工具，覆盖文档转换、图片处理、开发辅助等场景。
          <br className="hidden md:block" />
          无需安装，打开即用，简单高效。
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.6 }}
          className="flex items-center gap-8 mt-8"
        >
          {[
            { label: '款工具', value: `${totalTools}+` },
            { label: '在线可用', value: '100%' },
            { label: '无需注册', value: '免费' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-2xl md:text-3xl font-black text-white">{stat.value}</p>
              <p className="text-[12px] text-white/40 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

// ============ Sidebar ============
function Sidebar({
  activeCategory,
  onCategoryChange,
  toolCounts,
}: {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
  toolCounts: Record<string, number>;
}) {
  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ ...softSpring, delay: 0.1 }}
      className="hidden lg:flex w-[270px] flex-col border-r border-gray-200/60 bg-[#fafafa]/80 backdrop-blur-2xl px-4 py-6 shrink-0"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.3 }}
        className="flex items-center gap-3 px-3 mb-10"
      >
        <motion.div
          whileHover={{ scale: 1.08, rotate: -5 }}
          whileTap={{ scale: 0.95 }}
          transition={spring}
          className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25"
        >
          <Wrench className="h-5.5 w-5.5 text-white" strokeWidth={2} />
        </motion.div>
        <div>
          <h1 className="text-[18px] font-black text-gray-900 tracking-tight">万能工具箱</h1>
          <p className="text-[11px] text-gray-400 font-semibold tracking-wider">TOOLBOX PRO</p>
        </div>
      </motion.div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        <p className="px-3 mb-3 text-[11px] font-bold text-gray-400 uppercase tracking-widest">分类导航</p>
        {categories.map((cat, i) => {
          const Icon = getIcon(cat.icon);
          const isActive = activeCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...gentleSpring, delay: 0.1 + i * 0.04 }}
              onClick={() => onCategoryChange(cat.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "relative w-full flex items-center gap-3 rounded-2xl px-3.5 py-3 text-left cursor-pointer transition-colors duration-200",
                isActive ? "text-gray-900" : "text-gray-500 hover:text-gray-800"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-2xl bg-white shadow-sm shadow-gray-200/50 border border-gray-100"
                  transition={{ ...gentleSpring }}
                />
              )}
              <span className="relative z-10 text-lg">{cat.emoji}</span>
              <span className="relative z-10 text-[14px] font-semibold flex-1">{cat.name}</span>
              <span className={cn(
                "relative z-10 text-[12px] font-bold tabular-nums",
                isActive ? "text-blue-500" : "text-gray-300"
              )}>
                {toolCounts[cat.id] || 0}
              </span>
            </motion.button>
          );
        })}
      </nav>

      {/* Pro CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mx-1 mt-6 rounded-[20px] bg-gradient-to-br from-[#1d1d1f] to-[#3a3a3c] p-5 text-white cursor-pointer overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Star className="h-4 w-4 text-yellow-400" fill="currentColor" />
            <span className="text-[13px] font-bold">升级 Pro 版</span>
          </div>
          <p className="text-[12px] text-white/50 leading-relaxed mb-4">
            解锁全部高级功能<br />享受无限次使用
          </p>
          <div className="flex items-center gap-1.5 text-[12px] font-bold text-white/70">
            <span>了解更多</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </motion.div>
    </motion.aside>
  );
}

// ============ MobileNav ============
function MobileNav({
  activeCategory,
  onCategoryChange,
}: {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="lg:hidden mb-4">
      <div ref={scrollRef} className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              whileTap={{ scale: 0.93 }}
              className={cn(
                "relative flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-bold shrink-0 cursor-pointer transition-all duration-300",
                isActive
                  ? "text-white shadow-lg"
                  : "text-gray-600 bg-white/80 backdrop-blur-xl border border-gray-200/60 hover:border-gray-300"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-active"
                  className="absolute inset-0 rounded-full bg-gray-900"
                  transition={gentleSpring}
                />
              )}
              <span className="relative z-10">{cat.emoji}</span>
              <span className="relative z-10">{cat.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ============ Category Section Title ============
function SectionTitle({ category }: { category: Category }) {
  return (
    <motion.div
      key={category.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={gentleSpring}
      className="mb-6"
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{category.emoji}</span>
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">{category.name}</h2>
          <p className="text-[13px] text-gray-400 mt-0.5 font-medium">{category.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ============ Category Section (grouped view on 'all') ============
function CategorySection({
  category,
  categoryTools,
  onToolClick,
}: {
  category: Category;
  categoryTools: Tool[];
  onToolClick: (tool: Tool) => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      className="mb-12"
    >
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={gentleSpring}
        className="flex items-center gap-3 mb-5"
      >
        <span className="text-xl">{category.emoji}</span>
        <h3 className="text-[17px] font-bold text-gray-900 tracking-tight">{category.name}</h3>
        <span className="text-[12px] text-gray-300 font-bold">{categoryTools.length} 个</span>
        <div className="flex-1" />
        <motion.button
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1 text-[13px] font-semibold text-gray-400 hover:text-blue-500 transition-colors cursor-pointer"
        >
          查看全部
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-30px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {categoryTools.slice(0, 6).map((tool) => (
          <ToolCard key={tool.id} tool={tool} onClick={() => onToolClick(tool)} />
        ))}
      </motion.div>
    </motion.section>
  );
}

// ============ Featured Quick Cards ============
function FeaturedSection({ onToolClick }: { onToolClick: (tool: Tool) => void }) {
  const hotTools = tools.filter(t => t.tag === '热门');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...softSpring, delay: 0.3 }}
      className="mb-10"
    >
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="h-5 w-5 text-orange-500" />
        <h3 className="text-[17px] font-bold text-gray-900 tracking-tight">热门推荐</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {hotTools.map((tool, i) => {
          const Icon = getIcon(tool.icon);
          return (
            <motion.button
              key={tool.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...gentleSpring, delay: 0.4 + i * 0.06 }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onToolClick(tool)}
              className="group flex items-center gap-3 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 p-4 text-left cursor-pointer hover:shadow-lg hover:shadow-gray-200/50 transition-shadow duration-500"
            >
              <motion.div
                whileHover={{ rotate: -8, scale: 1.1 }}
                transition={spring}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br shrink-0 shadow-md",
                  tool.gradient
                )}
              >
                <Icon className="h-5 w-5 text-white" strokeWidth={1.8} />
              </motion.div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-gray-900 truncate">{tool.name}</p>
                <p className="text-[11px] text-gray-400 truncate mt-0.5">{tool.description}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

// ============ Search Header ============
function SearchHeader({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...gentleSpring, delay: 0.2 }}
      className="flex items-center gap-4 mb-6 lg:mb-8"
    >
      {/* Mobile Logo */}
      <motion.div
        whileTap={{ scale: 0.92 }}
        className="flex lg:hidden items-center gap-2.5"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md shadow-blue-500/20">
          <Wrench className="h-4.5 w-4.5 text-white" strokeWidth={2} />
        </div>
        <h1 className="text-[17px] font-black text-gray-900 tracking-tight">工具箱</h1>
      </motion.div>

      {/* Search */}
      <motion.div
        animate={{
          boxShadow: isFocused
            ? '0 0 0 4px rgba(59,130,246,0.1), 0 4px 20px rgba(0,0,0,0.06)'
            : '0 0 0 0px rgba(59,130,246,0), 0 2px 8px rgba(0,0,0,0.04)',
        }}
        transition={{ duration: 0.3 }}
        className="flex-1 relative max-w-md ml-auto rounded-2xl"
      >
        <Search className={cn(
          "absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 transition-colors duration-300",
          isFocused ? "text-blue-500" : "text-gray-400"
        )} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="搜索工具..."
          className="w-full rounded-2xl border border-gray-200/80 bg-white/80 backdrop-blur-xl pl-12 pr-10 py-3 text-[14px] font-medium text-gray-900 placeholder-gray-400 outline-none transition-colors duration-300 focus:border-blue-300/60 focus:bg-white"
        />
        <AnimatePresence>
          {searchQuery && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={spring}
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors"
            >
              <X className="h-3 w-3 text-gray-500" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// ============ Modal ============
function ToolModal({ tool, onClose }: { tool: Tool; onClose: () => void }) {
  const Icon = getIcon(tool.icon);
  const category = categories.find(c => c.id === tool.category);

  // Close on escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/30 backdrop-blur-xl"
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ ...spring }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-[28px] bg-white/95 backdrop-blur-2xl p-8 shadow-2xl shadow-black/10 border border-white/50"
      >
        {/* Close button */}
        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          transition={spring}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100/80 hover:bg-gray-200/80 cursor-pointer transition-colors z-10"
        >
          <X className="h-4 w-4 text-gray-500" />
        </motion.button>

        {/* Icon + title */}
        <div className="flex items-start gap-5">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ ...spring, delay: 0.1 }}
            className={cn(
              "flex h-[72px] w-[72px] items-center justify-center rounded-[22px] bg-gradient-to-br shadow-xl shrink-0",
              tool.gradient
            )}
          >
            <Icon className="h-9 w-9 text-white" strokeWidth={1.5} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...gentleSpring, delay: 0.15 }}
          >
            <h3 className="text-[22px] font-black text-gray-900 tracking-tight mb-1">{tool.name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm">{category?.emoji}</span>
              <span className="text-[13px] font-medium text-gray-400">{category?.name}</span>
              {tool.tag && (
                <span className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold",
                  tool.tag === 'AI' && "bg-violet-100 text-violet-600",
                  tool.tag === '热门' && "bg-amber-100 text-amber-600",
                  tool.tag === '新' && "bg-emerald-100 text-emerald-600",
                )}>
                  {tool.tag}
                </span>
              )}
            </div>
          </motion.div>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...gentleSpring, delay: 0.2 }}
          className="mt-6 text-[15px] text-gray-600 leading-relaxed"
        >
          {tool.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...gentleSpring, delay: 0.25 }}
          className="mt-6 p-5 rounded-[20px] bg-[#f5f5f7] border border-gray-100"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>
            <span className="text-[13px] font-bold text-gray-700">服务正常运行中</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '99.9%', label: '可用率' },
              { value: '<1s', label: '响应时间' },
              { value: '免费', label: '使用费用' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...gentleSpring, delay: 0.3 + i * 0.05 }}
              >
                <p className="text-[24px] font-black text-gray-900">{s.value}</p>
                <p className="text-[11px] text-gray-400 mt-0.5 font-semibold">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...gentleSpring, delay: 0.35 }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="mt-6 w-full flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4 text-[15px] font-bold text-white shadow-xl shadow-blue-500/25 cursor-pointer"
        >
          <Zap className="h-4.5 w-4.5" />
          立即使用
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// ============ Empty State ============
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={gentleSpring}
      className="flex flex-col items-center justify-center py-24"
    >
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="h-20 w-20 rounded-[24px] bg-gray-100 flex items-center justify-center mb-5"
      >
        <Search className="h-9 w-9 text-gray-300" />
      </motion.div>
      <p className="text-[16px] font-bold text-gray-400">没有找到匹配的工具</p>
      <p className="text-[13px] text-gray-300 mt-1.5 font-medium">换个关键词试试吧</p>
    </motion.div>
  );
}

// ============ App ============
export function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  const toolCounts = useMemo(() => {
    const counts: Record<string, number> = { all: tools.length };
    tools.forEach((t) => { counts[t.category] = (counts[t.category] || 0) + 1; });
    return counts;
  }, []);

  const filteredTools = useMemo(() => {
    let result = tools;
    if (activeCategory !== 'all') {
      result = result.filter((t) => t.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  const activeCategoryData = categories.find((c) => c.id === activeCategory);

  const handleCategoryChange = useCallback((id: string) => {
    setActiveCategory(id);
    setSearchQuery('');
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Group tools by category for "all" view
  const groupedByCategory = useMemo(() => {
    return categories
      .filter(c => c.id !== 'all')
      .map(cat => ({
        category: cat,
        tools: tools.filter(t => t.category === cat.id),
      }))
      .filter(g => g.tools.length > 0);
  }, []);

  const isAllView = activeCategory === 'all' && !searchQuery;
  const isSearching = !!searchQuery.trim();

  return (
    <div className="flex h-screen bg-[#f5f5f7]">
      {/* Sidebar */}
      <Sidebar
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        toolCounts={toolCounts}
      />

      {/* Main */}
      <main ref={mainRef} className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-8">
          {/* Search */}
          <SearchHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

          {/* Mobile Nav */}
          <MobileNav activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />

          {/* Content */}
          <AnimatePresence mode="wait">
            {isSearching ? (
              /* ===== Search Results ===== */
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={gentleSpring}
              >
                <div className="mb-5">
                  <p className="text-[14px] text-gray-500 font-medium">
                    找到{' '}
                    <span className="font-bold text-gray-900">{filteredTools.length}</span>{' '}
                    个相关工具
                  </p>
                </div>
                {filteredTools.length > 0 ? (
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    {filteredTools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} onClick={() => setSelectedTool(tool)} />
                    ))}
                  </motion.div>
                ) : (
                  <EmptyState />
                )}
              </motion.div>

            ) : isAllView ? (
              /* ===== All View (Hero + Featured + Grouped) ===== */
              <motion.div
                key="all"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <HeroSection totalTools={tools.length} />
                <FeaturedSection onToolClick={setSelectedTool} />

                {groupedByCategory.map((group) => (
                  <CategorySection
                    key={group.category.id}
                    category={group.category}
                    categoryTools={group.tools}
                    onToolClick={setSelectedTool}
                  />
                ))}
              </motion.div>

            ) : (
              /* ===== Specific Category ===== */
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={gentleSpring}
              >
                {activeCategoryData && <SectionTitle category={activeCategoryData} />}

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {filteredTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} onClick={() => setSelectedTool(tool)} />
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 mb-10 text-center"
          >
            <div className="inline-flex items-center gap-2.5 text-gray-300 mb-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gray-200/50">
                <Wrench className="h-3 w-3 text-gray-400" />
              </div>
              <span className="text-[12px] font-bold tracking-wider">万能工具箱</span>
            </div>
            <p className="text-[11px] text-gray-300 font-medium">
              所有工具均在浏览器中运行 · 数据安全不上传 · 用 ❤️ 打造
            </p>
          </motion.footer>
        </div>
      </main>

      {/* Modal */}
      <AnimatePresence>
        {selectedTool && (
          <ToolModal tool={selectedTool} onClose={() => setSelectedTool(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
