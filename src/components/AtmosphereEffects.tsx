import type { CSSProperties } from 'react';

const particles = Array.from({ length: 24 }, (_, index) => ({
  x: (index * 173 + 47) % 1000,
  y: (index * 281 + 113) % 1000,
  radius: index % 5 === 0 ? 1.7 : 1,
  color: index % 4 === 0 ? '#FFF3E6' : '#F6A45A',
  duration: 12 + (index % 6) * 1.6,
  delay: -((index * 7) % 22),
}));

const stars = Array.from({ length: 16 }, (_, index) => ({
  x: (index * 229 + 91) % 1000,
  y: (index * 367 + 53) % 1000,
  size: index % 5 === 0 ? 2.8 : 1.7,
  color: index % 3 === 0 ? '#FFF3E6' : '#F6A45A',
  duration: 9 + (index % 6) * 1.8,
  delay: -((index * 3) % 18),
}));

export default function AtmosphereEffects() {
  return (
    <>
      <svg
        className="atmosphere-backdrop"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="atmosphere-amber-glow">
            <stop offset="0" stopColor="#F6A45A" stopOpacity="0.12" />
            <stop offset="0.42" stopColor="#C85A22" stopOpacity="0.08" />
            <stop offset="1" stopColor="#C85A22" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="atmosphere-burnt-glow">
            <stop offset="0" stopColor="#A8441C" stopOpacity="0.09" />
            <stop offset="1" stopColor="#A8441C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="0" cy="0" rx="520" ry="420" fill="url(#atmosphere-amber-glow)" />
        <ellipse cx="960" cy="450" rx="520" ry="580" fill="url(#atmosphere-burnt-glow)" />
        <ellipse cx="500" cy="1000" rx="660" ry="340" fill="url(#atmosphere-amber-glow)" opacity="0.32" />
        <path
          d="M155 -40C165 240 145 540 175 1040M392 -20C378 280 410 640 390 1020M795 -30C820 260 780 680 806 1030"
          fill="none"
          stroke="#F6A45A"
          strokeOpacity="0.018"
          strokeWidth="1"
        />
        <path
          d="M-120 210C120 70 330 80 520 230S850 390 1120 215"
          fill="none"
          stroke="#F6A45A"
          strokeOpacity="0.018"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="atmosphere-particles"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {particles.map((particle, index) => (
          <circle
            key={`particle-${index}`}
            className="atmosphere-particle"
            cx={particle.x}
            cy={particle.y}
            r={particle.radius}
            fill={particle.color}
            style={
              {
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
              } satisfies CSSProperties
            }
          />
        ))}
        {stars.map((star, index) => (
          <path
            key={`star-${index}`}
            className="atmosphere-star"
            d={`M0 ${-star.size} L${star.size * 0.24} ${-star.size * 0.24} L${star.size} 0 L${star.size * 0.24} ${star.size * 0.24} L0 ${star.size} L${-star.size * 0.24} ${star.size * 0.24} L${-star.size} 0 L${-star.size * 0.24} ${-star.size * 0.24} Z`}
            transform={`translate(${star.x} ${star.y})`}
            fill={star.color}
            style={
              {
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              } satisfies CSSProperties
            }
          />
        ))}
      </svg>
    </>
  );
}
