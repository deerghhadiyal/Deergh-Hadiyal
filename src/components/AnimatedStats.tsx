import { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: 8, digits: 2, suffix: '+', label: 'PAYING CLIENTS DELIVERED' },
  { value: 48, digits: 2, suffix: '+', label: 'MASTER CUTS DELIVERED' },
  { value: 160, digits: 3, suffix: '+', label: 'HOURS OF FOOTAGE SCULPTED' },
  { value: 48, digits: 2, prefix: '<', suffix: 'h', label: 'AVERAGE TURNAROUND TIME' },
] as const;

function formatValue(value: number, digits: number, prefix = '', suffix = '') {
  return `${prefix}${String(value).padStart(digits, '0')}${suffix}`;
}

export default function AnimatedStats() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [prefersReducedMotion] = useState(
    () =>
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const showFinalValues = () => {
      STATS.forEach((stat, index) => {
        const element = valueRefs.current[index];
        if (element) {
          element.textContent = formatValue(
            stat.value,
            stat.digits,
            'prefix' in stat ? stat.prefix : '',
            stat.suffix
          );
        }
      });
    };

    if (prefersReducedMotion) {
      showFinalValues();
      return;
    }

    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      showFinalValues();
      return;
    }

    let frameId = 0;
    let startedAt = 0;
    const duration = 1050;
    const stagger = 125;

    const animate = (now: number) => {
      let hasPendingValues = false;

      STATS.forEach((stat, index) => {
        const element = valueRefs.current[index];
        if (!element) return;

        const elapsed = now - startedAt - index * stagger;
        const progress = Math.min(Math.max(elapsed / duration, 0), 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(stat.value * easedProgress);
        element.textContent =
          progress >= 1
            ? formatValue(
                stat.value,
                stat.digits,
                'prefix' in stat ? stat.prefix : '',
                stat.suffix
              )
            : formatValue(
                currentValue,
                stat.digits,
                'prefix' in stat ? stat.prefix : '',
                stat.suffix
              );

        if (progress < 1) hasPendingValues = true;
      });

      if (hasPendingValues) frameId = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        startedAt = performance.now();
        frameId = window.requestAnimationFrame(animate);
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="stats-section"
      aria-label="Portfolio statistics"
    >
      <div className="stats-grid">
        {STATS.map((stat, index) => {
          const finalValue = formatValue(
            stat.value,
            stat.digits,
            'prefix' in stat ? stat.prefix : '',
            stat.suffix
          );
          const initialValue = prefersReducedMotion
            ? finalValue
            : formatValue(0, stat.digits, 'prefix' in stat ? stat.prefix : '', stat.suffix);

          return (
            <div className="stat-card main-glow-card" key={stat.label}>
              <span
                ref={(element) => {
                  valueRefs.current[index] = element;
                }}
                className="stat-value"
                aria-label={finalValue}
              >
                {initialValue}
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}