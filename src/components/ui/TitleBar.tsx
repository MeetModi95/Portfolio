import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Square, X } from 'lucide-react';
import { useWindows } from '@/context/WindowContext';
import type { ComponentType } from 'react';

interface TitleBarProps {
  windowId: string;
  title: string;
  accentColor: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: ComponentType<any>;
}

export function TitleBar({ windowId, title, accentColor, icon: Icon }: TitleBarProps) {
  const { activeWindowId, closeWindow, minimizeWindow, toggleMaximize } = useWindows();
  const isActive = activeWindowId === windowId;
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div
      className="flex flex-col select-none shrink-0 rounded-t-xl overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
    >
      {/* TitleBar Content */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 select-none shrink-0"
        style={{ 
          background: isActive
            ? `linear-gradient(180deg, ${accentColor}18 0%, ${accentColor}08 100%)`
            : `linear-gradient(180deg, ${accentColor}08 0%, ${accentColor}03 100%)`,
        }}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0 py-1.5">
          <div style={{ color: accentColor }} className="shrink-0">
            <Icon size={14} />
          </div>
          <span className="text-xs font-semibold tracking-wide truncate" style={{ color: isActive ? `${accentColor}DD` : `${accentColor}88` }}>
            {title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <TitleBarButton onClick={() => minimizeWindow(windowId)} color="#F59E0B" hoverColor="#FBBF24">
            <Minus size={10} strokeWidth={3} />
          </TitleBarButton>
          <TitleBarButton onClick={() => toggleMaximize(windowId)} color="#10B981" hoverColor="#34D399">
            <Square size={9} strokeWidth={3} />
          </TitleBarButton>
          <TitleBarButton onClick={() => closeWindow(windowId)} color="#EF4444" hoverColor="#F87171">
            <X size={10} strokeWidth={3} />
          </TitleBarButton>
        </div>
      </div>

      {/* Sony Xperia Inspired Pulsating Lightbar */}
      <div 
        className="relative w-full h-[3px] overflow-hidden"
        style={{
          borderBottom: `1px solid ${accentColor}20`
        }}
      >
        {/* Glow Background Track */}
        <div 
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentColor}30, transparent)`,
            opacity: isActive ? 1 : 0.4
          }}
        />

        {/* Pulsating / Sweeping neon bar */}
        <motion.div
          className="w-full h-[2px] absolute top-[0.5px]"
          style={{
            background: `linear-gradient(90deg, 
              ${accentColor}00 0%, 
              ${accentColor}80 30%, 
              ${accentColor}FF 50%, 
              ${accentColor}80 70%, 
              ${accentColor}00 100%)`,
            boxShadow: `0 0 10px 1.5px ${accentColor}`,
          }}
          initial={{ x: '-100%' }}
          animate={isPressed ? {
            // Rapid scanning when dragging / clicked
            x: ['-100%', '100%'],
            scaleY: 1.5,
          } : isActive ? {
            // Breathy pulsation for active window
            opacity: [0.6, 1, 0.6],
            scaleY: isHovered ? 1.5 : 1,
            x: ['-20%', '20%']
          } : {
            // Static faint bar for background window
            opacity: 0.25,
            scaleY: 0.8,
            x: '0%'
          }}
          transition={isPressed ? {
            duration: 0.8,
            repeat: Infinity,
            ease: "linear"
          } : isActive ? {
            opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 4, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" },
            scaleY: { duration: 0.2 }
          } : {
            duration: 0.5
          }}
        />
      </div>
    </div>
  );
}

function TitleBarButton({ 
  children, 
  onClick, 
  color, 
  hoverColor 
}: { 
  children: React.ReactNode; 
  onClick: (e: React.MouseEvent) => void; 
  color: string; 
  hoverColor: string;
}) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(e); }}
      className="w-5 h-5 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-110 active:scale-90"
      style={{ backgroundColor: `${color}30`, border: `1px solid ${color}50` }}
      onMouseEnter={e => {
        e.currentTarget.style.backgroundColor = `${hoverColor}40`;
        e.currentTarget.style.borderColor = hoverColor;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.backgroundColor = `${color}30`;
        e.currentTarget.style.borderColor = `${color}50`;
      }}
    >
      <span style={{ color }}>{children}</span>
    </button>
  );
}
