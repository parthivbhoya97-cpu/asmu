import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Adorable 3D-shaded animated teddy bear character.
 * Expressions:
 *   idle | happy | waving | sad | angry | disappointed | confused |
 *   holding_heart | glowing_heart | hugging | writing | gentle
 */
export default function TeddyBear({
  mood = 'holding_heart',
  size = 240,
  onClick,
  showGlow = false,
  className = '',
  interactive = true,
}) {
  const [blinking, setBlinking] = useState(false);
  const [booped, setBooped] = useState(false);

  // Natural blinking loop
  useEffect(() => {
    let timeoutId;
    const scheduleBlink = () => {
      const delay = 2200 + Math.random() * 2600;
      timeoutId = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 160);
      }, delay);
    };
    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleTap = () => {
    if (!interactive) return;
    setBooped(true);
    window.setTimeout(() => setBooped(false), 520);
    onClick?.();
  };

  const isWaving = mood === 'waving';
  const isHoldingHeart =
    mood === 'holding_heart' || mood === 'glowing_heart' || mood === 'happy';
  const isGlowingHeart = mood === 'glowing_heart' || showGlow;
  const isHugging = mood === 'hugging';
  const isSad = mood === 'sad';
  const isAngry = mood === 'angry';
  const isDisappointed = mood === 'disappointed';
  const isConfused = mood === 'confused';
  const isWriting = mood === 'writing';
  const isGentle = mood === 'gentle';

  const renderEyes = () => {
    if (isHugging) {
      // Blissful squeezed-shut happy eyes during hug
      return (
        <g stroke="#3d211c" strokeWidth="4.2" strokeLinecap="round" fill="none">
          <path d="M98 118 Q107 109 116 118" />
          <path d="M144 118 Q153 109 162 118" />
        </g>
      );
    }

    if (blinking) {
      return (
        <g stroke="#3d211c" strokeWidth="3.8" strokeLinecap="round" fill="none">
          <path d="M98 117 Q107 121 116 117" />
          <path d="M144 117 Q153 121 162 117" />
        </g>
      );
    }

    if (mood === 'happy' || isWaving || isGlowingHeart) {
      return (
        <g>
          {/* Glossy joyful eyes */}
          <ellipse cx="107" cy="116" rx="7.6" ry="8.4" fill="#3a1e1a" />
          <ellipse cx="153" cy="116" rx="7.6" ry="8.4" fill="#3a1e1a" />
          <circle cx="109.8" cy="112.5" r="3" fill="#ffffff" />
          <circle cx="155.8" cy="112.5" r="3" fill="#ffffff" />
          <circle cx="104.5" cy="119" r="1.4" fill="#ffd9ea" />
          <circle cx="150.5" cy="119" r="1.4" fill="#ffd9ea" />
        </g>
      );
    }

    // Default / empathetic glossy eyes
    return (
      <g>
        <ellipse
          cx="107"
          cy={isSad || isDisappointed ? 118 : 116}
          rx="7.2"
          ry={isSad ? 8.2 : 7.6}
          fill="#3a1e1a"
        />
        <ellipse
          cx="153"
          cy={isSad || isDisappointed ? 118 : 116}
          rx="7.2"
          ry={isSad ? 8.2 : 7.6}
          fill="#3a1e1a"
        />
        <circle cx="109.2" cy={isSad ? 114.8 : 113} r="2.7" fill="#fff" />
        <circle cx="155.2" cy={isSad ? 114.8 : 113} r="2.7" fill="#fff" />
        {isSad && (
          <>
            {/* Soft glistening tear drop */}
            <motion.ellipse
              cx="100"
              cy="126"
              rx="2.6"
              ry="3.8"
              fill="#a6dcff"
              initial={{ opacity: 0.7, y: 0 }}
              animate={{ opacity: [0.85, 0.25, 0.85], y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
          </>
        )}
      </g>
    );
  };

  const renderBrows = () => {
    if (isSad) {
      return (
        <g stroke="#6b3e2e" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M95 104 Q104 99 113 102" />
          <path d="M165 104 Q156 99 147 102" />
        </g>
      );
    }
    if (isAngry) {
      // Soft apologetic empathetic brows ("I'm listening carefully")
      return (
        <g stroke="#6b3e2e" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M96 101 Q105 104 114 103" />
          <path d="M164 101 Q155 104 146 103" />
        </g>
      );
    }
    if (isDisappointed) {
      return (
        <g stroke="#6b3e2e" strokeWidth="2.8" strokeLinecap="round" fill="none">
          <path d="M95 106 Q104 101 114 104" />
          <path d="M165 106 Q156 101 146 104" />
        </g>
      );
    }
    if (isConfused) {
      return (
        <g stroke="#6b3e2e" strokeWidth="2.9" strokeLinecap="round" fill="none">
          <path d="M96 101 Q105 96 114 100" />
          <path d="M146 104 Q155 103 164 105" />
        </g>
      );
    }
    if (isGentle) {
      return (
        <g stroke="#6b3e2e" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.7">
          <path d="M97 102 Q105 98 113 101" />
          <path d="M147 101 Q155 98 163 102" />
        </g>
      );
    }
    return null;
  };

  const renderMouth = () => {
    if (isSad) {
      return (
        <path
          d="M120 144 Q130 137 140 144"
          stroke="#4f2820"
          strokeWidth="2.9"
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (isDisappointed) {
      return (
        <path
          d="M121 142 Q130 139 139 142"
          stroke="#4f2820"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (isAngry) {
      return (
        <path
          d="M123 142 Q130 141 137 142"
          stroke="#4f2820"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (isConfused) {
      return (
        <path
          d="M122 142 Q128 144 132 140 Q136 138 139 142"
          stroke="#4f2820"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (isHugging) {
      return (
        <g>
          <path
            d="M119 138 Q125 147 130 141 Q135 147 141 138"
            stroke="#4f2820"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="130" cy="144" rx="4.5" ry="3.2" fill="#f47d9b" opacity="0.85" />
        </g>
      );
    }
    // Sweet teddy W-smile
    return (
      <path
        d="M120 138 Q125.5 146 130 139.5 Q134.5 146 140 138"
        stroke="#4f2820"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    );
  };

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size * 1.06 }}
      onClick={handleTap}
      whileHover={interactive ? { scale: 1.04 } : undefined}
      whileTap={interactive ? { scale: 0.96 } : undefined}
      animate={
        booped
          ? { y: [0, -14, 0], rotate: [0, -4, 4, 0] }
          : isHugging
          ? { scale: [1, 1.06, 1.02, 1.06, 1], y: [0, -4, 0] }
          : isConfused
          ? { rotate: [0, 5, 5, 0] }
          : { y: [0, -6, 0] }
      }
      transition={
        booped
          ? { duration: 0.45, ease: 'easeOut' }
          : {
              duration: isHugging ? 2.4 : 3.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
      role={interactive ? 'button' : undefined}
      aria-label={interactive ? 'Pet the apology teddy bear' : 'Apology teddy bear'}
    >
      {/* Radiant halo behind teddy when glowing or hugging */}
      {(isGlowingHeart || isHugging) && (
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: isHugging
              ? 'radial-gradient(circle, rgba(255,140,185,0.48) 0%, rgba(190,145,255,0.22) 45%, transparent 72%)'
              : 'radial-gradient(circle, rgba(255,120,175,0.42) 0%, rgba(255,212,140,0.2) 42%, transparent 70%)',
            filter: 'blur(18px)',
          }}
          animate={{ scale: [0.95, 1.14, 0.95], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Floating emotion badges */}
      <AnimatePresence>
        {isHugging && (
          <>
            {[
              { x: -size * 0.34, y: -size * 0.25, emoji: '💗', d: 0 },
              { x: size * 0.34, y: -size * 0.28, emoji: '💕', d: 0.3 },
              { x: 0, y: -size * 0.44, emoji: '💖', d: 0.6 },
            ].map((h, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl pointer-events-none"
                initial={{ opacity: 0, scale: 0.3, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.2, 0.8],
                  x: h.x,
                  y: [0, h.y, h.y - 24],
                }}
                transition={{
                  duration: 2.1,
                  delay: h.d,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              >
                {h.emoji}
              </motion.span>
            ))}
          </>
        )}
        {isConfused && (
          <motion.span
            key="confused-q"
            className="absolute right-[10%] top-[8%] text-2xl font-bold pointer-events-none"
            initial={{ opacity: 0, y: 6, rotate: -10 }}
            animate={{ opacity: 1, y: [0, -6, 0], rotate: [8, -4, 8] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            💭
          </motion.span>
        )}
        {isWriting && (
          <motion.span
            key="writing-spark"
            className="absolute right-[6%] top-[24%] text-2xl pointer-events-none"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0.7, 1, 0.7], rotate: [-12, 12, -12], y: [0, -6, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ✨
          </motion.span>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 260 276"
        className="w-full h-full drop-shadow-[0_18px_28px_rgba(140,68,96,0.28)] overflow-visible"
      >
        <defs>
          {/* Soft 3D plush caramel fur gradients */}
          <radialGradient id="furHead" cx="42%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#f5cfa6" />
            <stop offset="48%" stopColor="#d99f6d" />
            <stop offset="86%" stopColor="#b57446" />
            <stop offset="100%" stopColor="#995d36" />
          </radialGradient>

          <radialGradient id="furBody" cx="45%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ecc094" />
            <stop offset="55%" stopColor="#cf9260" />
            <stop offset="100%" stopColor="#9c6139" />
          </radialGradient>

          <radialGradient id="furArm" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f0c79e" />
            <stop offset="60%" stopColor="#cc8d5b" />
            <stop offset="100%" stopColor="#965a34" />
          </radialGradient>

          <radialGradient id="creamPatch" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fff7ec" />
            <stop offset="68%" stopColor="#f5dfc6" />
            <stop offset="100%" stopColor="#e2c09d" />
          </radialGradient>

          <radialGradient id="innerEar" cx="50%" cy="55%" r="60%">
            <stop offset="0%" stopColor="#ffd7e2" />
            <stop offset="70%" stopColor="#f2a8be" />
            <stop offset="100%" stopColor="#c97d93" />
          </radialGradient>

          <radialGradient id="noseGrad" cx="38%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#7a4c42" />
            <stop offset="45%" stopColor="#4c261f" />
            <stop offset="100%" stopColor="#2c130f" />
          </radialGradient>

          <radialGradient id="cheekGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff7da6" stopOpacity={isHugging ? 0.85 : 0.62} />
            <stop offset="100%" stopColor="#ff7da6" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="heartGrad" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffb8d3" />
            <stop offset="38%" stopColor="#ff5f9e" />
            <stop offset="80%" stopColor="#e02e76" />
            <stop offset="100%" stopColor="#b81b5c" />
          </radialGradient>

          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9bc1" />
            <stop offset="50%" stopColor="#ec5390" />
            <stop offset="100%" stopColor="#c43d7b" />
          </linearGradient>

          <filter id="softHeartGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation={isGlowingHeart ? '7' : '3'} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="130" cy="256" rx="68" ry="12" fill="rgba(120, 56, 82, 0.22)" />

        {/* Ears (with cute wiggle when happy/waving) */}
        <motion.g
          style={{ originX: '84px', originY: '72px' }}
          animate={
            isWaving || mood === 'happy'
              ? { rotate: [0, -6, 2, 0] }
              : isSad
              ? { rotate: [0, -4, -4] }
              : { rotate: 0 }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="80" cy="72" r="28" fill="url(#furHead)" />
          <circle cx="80" cy="74" r="15.5" fill="url(#innerEar)" />
        </motion.g>

        <motion.g
          style={{ originX: '176px', originY: '72px' }}
          animate={
            isWaving || mood === 'happy'
              ? { rotate: [0, 6, -2, 0] }
              : isSad
              ? { rotate: [0, 4, 4] }
              : { rotate: 0 }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="180" cy="72" r="28" fill="url(#furHead)" />
          <circle cx="180" cy="74" r="15.5" fill="url(#innerEar)" />
        </motion.g>

        {/* Feet / Hind Paws */}
        <g>
          <ellipse cx="94" cy="240" rx="28" ry="20" fill="url(#furBody)" transform="rotate(-10 94 240)" />
          <ellipse cx="93" cy="241" rx="14.5" ry="10.5" fill="url(#creamPatch)" transform="rotate(-10 93 241)" />
          <circle cx="85" cy="233" r="3.4" fill="#e8a7be" />
          <circle cx="93" cy="230" r="3.6" fill="#e8a7be" />
          <circle cx="101" cy="233" r="3.3" fill="#e8a7be" />

          <ellipse cx="166" cy="240" rx="28" ry="20" fill="url(#furBody)" transform="rotate(10 166 240)" />
          <ellipse cx="167" cy="241" rx="14.5" ry="10.5" fill="url(#creamPatch)" transform="rotate(10 167 241)" />
          <circle cx="159" cy="233" r="3.3" fill="#e8a7be" />
          <circle cx="167" cy="230" r="3.6" fill="#e8a7be" />
          <circle cx="175" cy="233" r="3.4" fill="#e8a7be" />
        </g>

        {/* Plump Belly Body */}
        <ellipse cx="130" cy="204" rx="58" ry="52" fill="url(#furBody)" />
        <ellipse cx="130" cy="207" rx="35" ry="33" fill="url(#creamPatch)" />

        {/* Subtle silk ribbon bowtie at neck */}
        <g transform="translate(130, 165)">
          <path d="M-24 -6 Q-10 -12 0 0 Q-10 12 -24 6 Q-28 0 -24 -6 Z" fill="url(#ribbonGrad)" />
          <path d="M24 -6 Q10 -12 0 0 Q10 12 24 6 Q28 0 24 -6 Z" fill="url(#ribbonGrad)" />
          <path d="M-5 3 L-13 18 L-3 15 Z" fill="#d94584" />
          <path d="M5 3 L13 18 L3 15 Z" fill="#d94584" />
          <ellipse cx="0" cy="0" rx="7" ry="6.2" fill="#ffb1d0" stroke="#c93e7a" strokeWidth="1.2" />
        </g>

        {/* Left Arm */}
        <motion.g
          style={{ originX: '84px', originY: '182px' }}
          animate={
            isHugging
              ? { rotate: [-42, -52, -42], scale: [1, 1.08, 1] }
              : isHoldingHeart
              ? { rotate: -26 }
              : isWriting
              ? { rotate: [-20, -14, -20] }
              : { rotate: [0, 4, 0] }
          }
          transition={{ duration: isHugging ? 1.4 : 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="69" cy="198" rx="20" ry="31" fill="url(#furArm)" transform="rotate(28 69 198)" />
          <ellipse cx="62" cy="215" rx="11" ry="8.5" fill="url(#creamPatch)" transform="rotate(22 62 215)" />
        </motion.g>

        {/* Right Arm (Waves enthusiastically!) */}
        <motion.g
          style={{ originX: '176px', originY: '182px' }}
          animate={
            isWaving
              ? { rotate: [-62, -104, -56, -98, -62] }
              : isHugging
              ? { rotate: [42, 52, 42], scale: [1, 1.08, 1] }
              : isHoldingHeart
              ? { rotate: 26 }
              : isWriting
              ? { rotate: [26, 36, 22, 34, 26] }
              : { rotate: [0, -4, 0] }
          }
          transition={{
            duration: isWaving ? 1.15 : isWriting ? 0.9 : isHugging ? 1.4 : 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ellipse cx="191" cy="198" rx="20" ry="31" fill="url(#furArm)" transform="rotate(-28 191 198)" />
          <ellipse cx="198" cy="215" rx="11" ry="8.5" fill="url(#creamPatch)" transform="rotate(-22 198 215)" />
        </motion.g>

        {/* 3D Teddy Head */}
        <motion.g
          style={{ originX: '130px', originY: '126px' }}
          animate={
            isConfused
              ? { rotate: [0, 8, 8, 0] }
              : isSad || isDisappointed
              ? { y: [0, 3, 0] }
              : isWaving
              ? { rotate: [-3, 3, -3] }
              : { rotate: [0, 1.2, -1.2, 0] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Main round plush head */}
          <ellipse cx="130" cy="116" rx="64" ry="56" fill="url(#furHead)" />
          {/* Top-left fur highlight for plush 3D look */}
          <ellipse
            cx="110"
            cy="82"
            rx="28"
            ry="13"
            fill="rgba(255,244,230,0.34)"
            transform="rotate(-14 110 82)"
          />

          {/* Tiny tuft of hair on top */}
          <path
            d="M124 63 Q127 50 132 58 Q137 49 140 62"
            fill="#d69a67"
            stroke="#b67647"
            strokeWidth="1.2"
          />

          {/* Rosy glowing cheeks */}
          <ellipse cx="89" cy="130" rx="14" ry="9.5" fill="url(#cheekGrad)" />
          <ellipse cx="171" cy="130" rx="14" ry="9.5" fill="url(#cheekGrad)" />

          {/* Cream Snout Patch */}
          <ellipse cx="130" cy="134" rx="28" ry="21" fill="url(#creamPatch)" />

          {/* Eyebrows */}
          {renderBrows()}

          {/* Eyes */}
          {renderEyes()}

          {/* Glossy button nose */}
          <ellipse cx="130" cy="128" rx="9.8" ry="7.4" fill="url(#noseGrad)" />
          <ellipse cx="127" cy="125.4" rx="3.3" ry="2" fill="rgba(255,255,255,0.52)" />
          <path d="M130 135.4 L130 139.5" stroke="#4f2820" strokeWidth="2.4" strokeLinecap="round" />

          {/* Mouth */}
          {renderMouth()}
        </motion.g>

        {/* Held Glowing Heart (Welcome / Happy / Reveal / Love states) */}
        {(isHoldingHeart || isGlowingHeart || isHugging) && (
          <motion.g
            style={{ originX: '130px', originY: '205px' }}
            animate={
              isGlowingHeart || isHugging
                ? { scale: [1, 1.12, 1, 1.08, 1], y: [0, -3, 0] }
                : { scale: [1, 1.05, 1] }
            }
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            filter="url(#softHeartGlow)"
          >
            <path
              d="M130 232 C130 232 95 210 95 189 C95 176 105 168 117 168 C124 168 128 172 130 176 C132 172 136 168 143 168 C155 168 165 176 165 189 C165 210 130 232 130 232 Z"
              fill="url(#heartGrad)"
            />
            {/* Glossy 3D heart specular shine */}
            <path
              d="M108 180 Q114 173 121 176"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="105" cy="187" r="2.6" fill="rgba(255,255,255,0.6)" />
          </motion.g>
        )}

        {/* Cute mini envelope while writing */}
        {isWriting && (
          <motion.g
            transform="translate(102, 190)"
            animate={{ rotate: [-3, 3, -3], y: [0, -2, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="0"
              y="0"
              width="56"
              height="38"
              rx="6"
              fill="#fff3f7"
              stroke="#ec7da9"
              strokeWidth="2.4"
            />
            <path d="M2 4 L28 22 L54 4" fill="none" stroke="#ec7da9" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="28" cy="20" r="6" fill="#ff5c99" />
            <text x="28" y="23" textAnchor="middle" fontSize="8" fill="#fff">
              ♥
            </text>
          </motion.g>
        )}

        {/* Holding paws gently cradling the heart or hug */}
        {isHoldingHeart && !isHugging && (
          <g>
            <ellipse cx="97" cy="203" rx="13" ry="10.5" fill="url(#furArm)" transform="rotate(-18 97 203)" />
            <ellipse cx="163" cy="203" rx="13" ry="10.5" fill="url(#furArm)" transform="rotate(18 163 203)" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
