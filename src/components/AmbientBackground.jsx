import React, { useMemo } from 'react';

export default function AmbientBackground({ intensity = 'normal' }) {
  const heartCount = intensity === 'high' ? 22 : 14;
  const sparkleCount = intensity === 'high' ? 24 : 16;

  const hearts = useMemo(() => {
    const glyphs = ['💗', '💕', '💖', '🩷', '💜', '✨'];
    return Array.from({ length: heartCount }, (_, i) => ({
      id: i,
      left: `${(i * 7.3 + (i % 3) * 4.1) % 96}%`,
      size: 13 + (i % 4) * 6,
      duration: 13 + (i % 5) * 3.4,
      delay: -(i * 1.9),
      sway: `${i % 2 === 0 ? '' : '-'}${22 + (i % 4) * 14}px`,
      spin: `${i % 2 === 0 ? '' : '-'}${14 + (i % 3) * 10}deg`,
      maxOpacity: 0.24 + (i % 3) * 0.14,
      glyph: glyphs[i % glyphs.length],
    }));
  }, [heartCount]);

  const sparkles = useMemo(() => {
    return Array.from({ length: sparkleCount }, (_, i) => ({
      id: i,
      left: `${(i * 11.7 + 5) % 95}%`,
      top: `${(i * 17.3 + 8) % 92}%`,
      size: 6 + (i % 3) * 4,
      duration: 3.1 + (i % 4) * 0.9,
      delay: -(i * 0.65),
      color: i % 3 === 0 ? '#ffd089' : i % 3 === 1 ? '#ff8ec0' : '#c7a4ff',
    }));
  }, [sparkleCount]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft pastel aurora orbs */}
      <div
        className="ambient-orb"
        style={{
          width: '44vw',
          height: '44vw',
          top: '-14vw',
          left: '-10vw',
          background: 'radial-gradient(circle, rgba(255,142,192,0.55), transparent 70%)',
        }}
      />
      <div
        className="ambient-orb"
        style={{
          width: '40vw',
          height: '40vw',
          bottom: '-12vw',
          right: '-8vw',
          animationDelay: '-5s',
          background: 'radial-gradient(circle, rgba(176,142,255,0.52), transparent 70%)',
        }}
      />
      <div
        className="ambient-orb"
        style={{
          width: '28vw',
          height: '28vw',
          top: '38%',
          left: '62%',
          animationDelay: '-9s',
          background: 'radial-gradient(circle, rgba(255,204,160,0.38), transparent 70%)',
        }}
      />

      {/* Twinkling star sparkles */}
      {sparkles.map((s) => (
        <span
          key={`spark-${s.id}`}
          className="sparkle-dot"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            '--duration': `${s.duration}s`,
            '--delay': `${s.delay}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill={s.color} className="w-full h-full">
            <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
          </svg>
        </span>
      ))}

      {/* Rising floating hearts */}
      {hearts.map((h) => (
        <span
          key={`heart-${h.id}`}
          className="floating-heart select-none"
          style={{
            left: h.left,
            fontSize: `${h.size}px`,
            '--duration': `${h.duration}s`,
            '--delay': `${h.delay}s`,
            '--sway': h.sway,
            '--spin': h.spin,
            '--max-opacity': h.maxOpacity,
          }}
        >
          {h.glyph}
        </span>
      ))}
    </div>
  );
}
