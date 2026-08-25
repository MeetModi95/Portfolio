// Flaticon Retro Computer — Lineal Color style icons
// Loaded via CDN with preconnect + preload for instant rendering
// Attribution: Icons by Freepik / prettycons / Flaticon (flaticon.com)
// Free for personal and commercial use with attribution

import { useEffect } from 'react';

const CDN_BASE = 'https://cdn-icons-png.flaticon.com';

// Icon URLs — use largest available size for crisp rendering
const iconUrls: Record<string, string> = {
  about: `${CDN_BASE}/512/7340/7340710.png`,
  projects: `${CDN_BASE}/512/11072/11072254.png`,
  skills: `${CDN_BASE}/512/18043/18043561.png`,
  experience: `${CDN_BASE}/512/11321/11321307.png`,
  education: `${CDN_BASE}/512/2987/2987867.png`,
  resume: `${CDN_BASE}/512/12908/12908904.png`,
  contact: `${CDN_BASE}/512/2132/2132622.png`,
  terminal: `${CDN_BASE}/512/9825/9825966.png`,
};

// Preload all icons into browser cache on first load
const preloaded = new Set<string>();

export function preloadIcons() {
  Object.values(iconUrls).forEach(url => {
    if (preloaded.has(url)) return;
    preloaded.add(url);
    // Use <link rel="preload"> for priority loading
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = url;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
    // Also warm via Image() for browsers that don't honor preload
    const img = new Image();
    img.src = url;
  });
}

export function useIconPreload() {
  useEffect(() => { preloadIcons(); }, []);
}

interface FlaticonImgProps {
  name: keyof typeof iconUrls;
  size?: number;
  className?: string;
}

export function FlaticonImg({ name, size = 32, className }: FlaticonImgProps) {
  return (
    <img
      src={iconUrls[name]}
      alt={name}
      width={size}
      height={size}
      className={className}
      loading="eager"
      crossOrigin="anonymous"
      style={{ imageRendering: 'auto' }}
    />
  );
}

type IconProps = { size?: number; className?: string };

export function IconAbout({ size = 32, className }: IconProps) {
  return <FlaticonImg name="about" size={size} className={className} />;
}
export function IconProjects({ size = 32, className }: IconProps) {
  return <FlaticonImg name="projects" size={size} className={className} />;
}
export function IconSkills({ size = 32, className }: IconProps) {
  return <FlaticonImg name="skills" size={size} className={className} />;
}
export function IconExperience({ size = 32, className }: IconProps) {
  return <FlaticonImg name="experience" size={size} className={className} />;
}
export function IconEducation({ size = 32, className }: IconProps) {
  return <FlaticonImg name="education" size={size} className={className} />;
}
export function IconResume({ size = 32, className }: IconProps) {
  return <FlaticonImg name="resume" size={size} className={className} />;
}
export function IconContact({ size = 32, className }: IconProps) {
  return <FlaticonImg name="contact" size={size} className={className} />;
}
export function IconTerminal({ size = 32, className }: IconProps) {
  return <FlaticonImg name="terminal" size={size} className={className} />;
}
