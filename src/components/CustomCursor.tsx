import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const hasEnteredWindow = useRef(false);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      if (!hasEnteredWindow.current) {
        hasEnteredWindow.current = true;
        setIsVisible(true);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target;
      setIsHovered(
        target instanceof Element &&
          Boolean(target.closest('a, button, [role="button"], input, select, textarea')),
      );
    };

    const handlePointerLeave = () => {
      hasEnteredWindow.current = false;
      setIsVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [pointerX, pointerY]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-9999 rounded-full border border-olive backdrop-blur-[2px]"
      style={{ x: pointerX, y: pointerY, translate: '-50% -50%' }}
      animate={{
        width: 28,
        height: 28,
        borderColor: isHovered ? 'rgba(99, 107, 47, 0.9)' : 'rgba(99, 107, 47, 0.5)',
        backgroundColor: isHovered ? 'rgba(99, 107, 47, 0.08)' : 'transparent',
      }}
      transition={{ width: { duration: 0.16 }, height: { duration: 0.16 }, duration: 0.16 }}
    />
  );
}
