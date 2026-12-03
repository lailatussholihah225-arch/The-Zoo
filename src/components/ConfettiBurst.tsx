import React, { useEffect, useState } from 'react';

interface ConfettiBurstProps {
  trigger: number;
}

interface Particle {
  id: number;
  left: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
}

const COLORS = ['#2ECC71', '#FFC93C', '#4FC3F7', '#FF8A3D', '#FF6B81', '#A855F7'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ trigger }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger <= 0) return;

    const generated: Particle[] = Array.from({ length: 32 }).map((_, i) => ({
      id: Date.now() + i,
      left: 8 + Math.random() * 84,
      color: COLORS[i % COLORS.length],
      size: 8 + Math.floor(Math.random() * 8),
      delay: Math.random() * 0.22,
      duration: 1.1 + Math.random() * 0.8,
      rotation: Math.floor(Math.random() * 360),
    }));

    setParticles(generated);
    const timer = window.setTimeout(() => setParticles([]), 2100);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden no-print"
    >
      <style>{`
        @keyframes confettiFall {
          0% {
            transform: translateY(-20px) rotate(0deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(540deg) scale(0.75);
            opacity: 0;
          }
        }
      `}</style>
      {particles.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: '-16px',
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.65}px`,
            backgroundColor: p.color,
            borderRadius: '3px',
            transform: `rotate(${p.rotation}deg)`,
            animation: `confettiFall ${p.duration}s cubic-bezier(0.2, 0.8, 0.3, 1) ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
};
