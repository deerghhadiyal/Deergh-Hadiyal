import { useEffect, useRef } from 'react';

export default function CursorEnvironment() {
  const environmentRef = useRef<HTMLDivElement | null>(null);
  const positionRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const environment = environmentRef.current;
    const positioner = positionRef.current;
    const dot = dotRef.current;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!environment || !positioner || !dot || !finePointer.matches || reducedMotion.matches) {
      return;
    }

    const dotPosition = { x: 0, y: 0 };
    const dotDirection = { x: 0, y: 0 };
    let previousPointerPosition: { x: number; y: number } | null = null;
    let lastPointerMove = 0;
    let frameId = 0;

    const animateDot = () => {
      frameId = 0;
      const decay = Math.max(0, 1 - (performance.now() - lastPointerMove) / 220);
      const targetX = dotDirection.x * decay;
      const targetY = dotDirection.y * decay;
      dotPosition.x += (targetX - dotPosition.x) * 0.28;
      dotPosition.y += (targetY - dotPosition.y) * 0.28;
      dot.style.transform = `translate3d(${dotPosition.x}px, ${dotPosition.y}px, 0)`;

      if (decay > 0 || Math.abs(targetX - dotPosition.x) > 0.1 || Math.abs(targetY - dotPosition.y) > 0.1) {
        frameId = window.requestAnimationFrame(animateDot);
      }
    };

    const getHoverState = (targetNode: EventTarget | null) => {
      if (!(targetNode instanceof Element)) return '';
      if (targetNode.closest('button, [role="button"], input, textarea, select')) return 'button';
      if (targetNode.closest('a')) return 'link';
      return '';
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;

      positioner.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      if (previousPointerPosition) {
        const dx = event.clientX - previousPointerPosition.x;
        const dy = event.clientY - previousPointerPosition.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0) {
          const offset = Math.min(distance / 6, 1) * 12;
          dotDirection.x = (dx / distance) * offset;
          dotDirection.y = (dy / distance) * offset;
          lastPointerMove = performance.now();
          if (!frameId) frameId = window.requestAnimationFrame(animateDot);
        }
      }
      previousPointerPosition = { x: event.clientX, y: event.clientY };
      environment.dataset.active = 'true';
      const hoverState = getHoverState(event.target);
      if (hoverState) environment.dataset.hover = hoverState;
      else delete environment.dataset.hover;
    };

    const handlePointerLeave = () => {
      delete environment.dataset.active;
      delete environment.dataset.hover;
      delete environment.dataset.pressed;
      dotDirection.x = 0;
      dotDirection.y = 0;
      previousPointerPosition = null;
      lastPointerMove = performance.now() - 220;
      if (!frameId) frameId = window.requestAnimationFrame(animateDot);
    };

    const handlePointerDown = () => {
      environment.dataset.pressed = 'true';
    };

    const handlePointerUp = () => {
      delete environment.dataset.pressed;
    };

    const handleMotionPreferenceChange = () => {
      if (reducedMotion.matches) {
        document.documentElement.classList.remove('has-organic-cursor');
        delete environment.dataset.active;
        delete environment.dataset.hover;
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
        dotPosition.x = 0;
        dotPosition.y = 0;
        dotDirection.x = 0;
        dotDirection.y = 0;
        previousPointerPosition = null;
        dot.style.transform = 'translate3d(0, 0, 0)';
      } else if (finePointer.matches) {
        document.documentElement.classList.add('has-organic-cursor');
      }
    };

    document.documentElement.classList.add('has-organic-cursor');
    reducedMotion.addEventListener('change', handleMotionPreferenceChange);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });

    return () => {
      document.documentElement.classList.remove('has-organic-cursor');
      reducedMotion.removeEventListener('change', handleMotionPreferenceChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div ref={environmentRef} className="cursor-environment" aria-hidden="true">
      <div ref={positionRef} className="cursor-position">
        <div className="cursor-light" />
        <div className="cursor-ring">
          <span ref={dotRef} className="cursor-dot" />
        </div>
      </div>
    </div>
  );
}
