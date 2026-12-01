import { useRef } from 'react';

const MIN_DISTANCE = 70;

/** 가로 스와이프를 감지한다. 세로 스크롤 동작은 무시한다. */
export default function useSwipe({ onSwipeLeft, onSwipeRight }) {
  const start = useRef(null);

  return {
    onTouchStart: (event) => {
      const { clientX, clientY } = event.touches[0];
      start.current = event.touches.length === 1 ? { x: clientX, y: clientY } : null;
    },
    onTouchEnd: (event) => {
      if (!start.current) return;
      const dx = event.changedTouches[0].clientX - start.current.x;
      const dy = event.changedTouches[0].clientY - start.current.y;
      start.current = null;

      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0) onSwipeLeft();
      else onSwipeRight();
    },
  };
}
