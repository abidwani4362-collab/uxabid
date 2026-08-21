import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CustomCursorProps {
  cursorText: string;
  cursorVariant: 'default' | 'project' | 'link' | 'explore' | 'drag';
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ cursorText, cursorVariant }) => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check for touch device to disable custom cursor on mobile/touch
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  const isExpanded = cursorVariant !== 'default' || cursorText !== '';

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center font-mono text-[11px] font-medium tracking-wider uppercase text-white shadow-sm"
      animate={{
        x: mousePosition.x - (isExpanded ? 36 : 6),
        y: mousePosition.y - (isExpanded ? 36 : 6),
        width: isExpanded ? 72 : 12,
        height: isExpanded ? 72 : 12,
        backgroundColor: isExpanded ? '#111111' : '#FF5A36',
        borderRadius: '50%',
        scale: isExpanded ? 1 : 1,
        opacity: isVisible ? 0.95 : 0
      }}
      transition={{
        type: 'spring',
        damping: 28,
        stiffness: 350,
        mass: 0.5
      }}
    >
      {isExpanded && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center px-1 leading-none select-none text-[10px]"
        >
          {cursorText || (cursorVariant === 'project' ? 'VIEW' : cursorVariant === 'link' ? '↗' : 'EXPLORE')}
        </motion.span>
      )}
    </motion.div>
  );
};
