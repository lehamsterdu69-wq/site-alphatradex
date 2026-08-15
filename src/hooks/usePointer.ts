import { useEffect, useState } from 'react';

/** Tracks normalized pointer position in NDC (-1..1) plus raw screen coords, with damping handled by consumer. */
export function usePointer() {
  const [pointer, setPointer] = useState({ x: 0, y: 0, sx: 0, sy: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPointer({ x, y, sx: e.clientX, sy: e.clientY });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return pointer;
}
