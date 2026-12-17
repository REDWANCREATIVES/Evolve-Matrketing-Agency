import React, { useRef, MouseEvent, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface ParallaxCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  key?: React.Key;
}

export default function ParallaxCard({
  children,
  className = '',
  innerClassName = 'w-full h-full',
  id,
  onClick,
  onMouseEnter,
  onMouseLeave
}: ParallaxCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Core normalized mouse positions (0 to 1, default 0.5 is center)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Smooth springs for fluid motion (with premium high-end damping)
  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  // Rotation ranges (max 8 degrees tilt for professional elegance)
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);

  // Image offset range (max 10px translate for dual-depth effect)
  const imgX = useTransform(smoothX, [0, 1], [-10, 10]);
  const imgY = useTransform(smoothY, [0, 1], [-10, 10]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width;
    const mouseY = (e.clientY - rect.top) / rect.height;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    // Reset smoothly to center
    x.set(0.5);
    y.set(0.5);
    if (onMouseLeave) onMouseLeave();
  };

  return (
    <motion.div
      ref={cardRef}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative cursor-pointer select-none transition-shadow duration-300 ${className}`}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
      }}
    >
      <motion.div
        className={innerClassName}
        style={{
          transformStyle: 'preserve-3d',
          // Pass custom CSS variables down so child elements can consume them in pure Tailwind/CSS
          '--img-x': useTransform(imgX, (v) => `${v}px`) as any,
          '--img-y': useTransform(imgY, (v) => `${v}px`) as any,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
