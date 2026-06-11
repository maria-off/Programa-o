/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MascotId } from '../types';

interface MascotVisualProps {
  id: MascotId;
  expression?: 'normal' | 'happy' | 'sad' | 'thinking';
  animated?: boolean;
  size?: number;
  speechBubble?: string | null;
}

export default function MascotVisual({
  id,
  expression = 'normal',
  animated = true,
  size = 140,
  speechBubble = null
}: MascotVisualProps) {

  // SVG Renderers for the mascots
  const renderMascotSVG = () => {
    switch (id) {
      case 'bit':
        return renderBitRobot();
      case 'py':
        return renderPyPython();
      case 'ruby':
        return renderRubyGem();
      default:
        return null;
    }
  };

  // 1. Bit the Robot SVG
  const renderBitRobot = () => {
    let eyeY = 48;
    let eyeHeight = 12;
    let mouthType = "smile"; // smile, worry, flat, thinking

    if (expression === 'happy') {
      eyeY = 44;
      eyeHeight = 8; // happy arcs
    } else if (expression === 'sad') {
      eyeY = 50;
      eyeHeight = 10;
      mouthType = "worry";
    } else if (expression === 'thinking') {
      eyeY = 46;
      eyeHeight = 14;
      mouthType = "thinking";
    }

    return (
      <svg width="100%" height="100%" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Shadow */}
        <ellipse cx="60" cy="110" rx="25" ry="5" fill="#cbd5e1" />
        
        {/* Floating motion wrap */}
        <g>
          {/* Main Body */}
          <rect x="30" y="30" width="60" height="56" rx="18" fill="url(#bit-body-grad)" stroke="#1e40af" strokeWidth="2.5" />
          
          {/* Side Ears/Antennas */}
          <rect x="23" y="48" width="8" height="18" rx="4" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <rect x="89" y="48" width="8" height="18" rx="4" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <circle cx="27" cy="57" r="2" fill="#ef4444" />
          <circle cx="93" cy="57" r="2" fill="#ef4444" />

          {/* Core Antenna */}
          <line x1="60" y1="30" x2="60" y2="16" stroke="#1e40af" strokeWidth="3" />
          <line x1="56" y1="18" x2="64" y2="18" stroke="#1e40af" strokeWidth="2.5" />
          <circle cx="60" cy="12" r="5" fill="#facc15" stroke="#1e40af" strokeWidth="2">
            {animated && (
              <animate attributeName="fill" values="#facc15;#ef4444;#facc15" dur="2s" repeatCount="indefinite" />
            )}
          </circle>

          {/* Screen Face */}
          <rect x="38" y="38" width="44" height="32" rx="8" fill="#1e293b" />

          {/* Eyes based on expression */}
          {expression === 'happy' ? (
            // Happy arched eyes
            <>
              <path d="M 43 52 Q 48 44 53 52" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              <path d="M 67 52 Q 72 44 77 52" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            </>
          ) : expression === 'sad' ? (
            // Sad slant eyes
            <>
              <path d="M 44 48 L 52 52" stroke="#f87171" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 76 48 L 68 52" stroke="#f87171" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : expression === 'thinking' ? (
            // Thinking uneven eyes
            <>
              <circle cx="48" cy="50" r="4" fill="#38bdf8" />
              <circle cx="72" cy="48" r="5.5" fill="#38bdf8" />
              {/* Eyebrow slant */}
              <line x1="44" y1="42" x2="52" y2="44" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
              <line x1="68" y1="40" x2="76" y2="40" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            // Normal bright eyes
            <>
              <circle cx="48" cy="52" r="5" fill="#38bdf8" />
              <circle cx="72" cy="52" r="5" fill="#38bdf8" />
            </>
          )}

          {/* Mouth */}
          {mouthType === 'smile' && (
            <path d="M 52 62 Q 60 70 68 62" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          )}
          {mouthType === 'worry' && (
            <path d="M 54 64 Q 60 59 66 64" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          )}
          {mouthType === 'thinking' && (
            <line x1="53" y1="63" x2="67" y2="61" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          )}

          {/* Belly buttons / lights */}
          <circle cx="48" cy="78" r="3" fill="#ef4444" />
          <circle cx="60" cy="78" r="3" fill="#22c55e" />
          <circle cx="72" cy="78" r="3" fill="#3b82f6" />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="bit-body-grad" x1="30" y1="30" x2="90" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  // 2. Py the Python/Snake SVG
  const renderPyPython = () => {
    return (
      <svg width="100%" height="100%" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft shadow */}
        <ellipse cx="60" cy="108" rx="28" ry="6" fill="#cbd5e1" />

        {/* Main Body coiled */}
        <g>
          {/* Base Coils */}
          <path d="M 30 92 Q 60 102 90 92 Q 100 86 90 78 Q 60 84 30 78 Q 20 86 30 92 Z" fill="#10b981" stroke="#047857" strokeWidth="2" />
          <path d="M 40 80 Q 60 88 80 80 Q 90 74 80 66 Q 60 72 40 66 Q 30 74 40 80 Z" fill="#059669" stroke="#047857" strokeWidth="1.5" />

          {/* Head & Neck */}
          <path d="M 52 70 L 52 48 Q 50 30 65 30 Q 80 30 78 48 L 78 70 Z" fill="#10b981" stroke="#047857" strokeWidth="2" />

          {/* Cute Yellow Belly Stripe */}
          <path d="M 58 70 L 58 48 Q 58 35 65 35 Q 72 35 72 48 L 72 70" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

          {/* Glasses */}
          <ellipse cx="58" cy="46" rx="8" ry="8" stroke="#1e293b" strokeWidth="2.5" fill="#ffffff" fillOpacity="0.2" />
          <ellipse cx="72" cy="46" rx="8" ry="8" stroke="#1e293b" strokeWidth="2.5" fill="#ffffff" fillOpacity="0.2" />
          <line x1="66" y1="46" x2="64" y2="46" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="50" y1="46" x2="52" y2="44" stroke="#1e293b" strokeWidth="2" />
          <line x1="80" y1="46" x2="78" y2="44" stroke="#1e293b" strokeWidth="2" />

          {/* Eyes behind glasses */}
          {expression === 'happy' ? (
            <>
              <path d="M 55 46 Q 58 41 61 46" stroke="#047857" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M 69 46 Q 72 41 75 46" stroke="#047857" strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          ) : expression === 'sad' ? (
            <>
              <line x1="55" y1="48" x2="61" y2="44" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
              <line x1="75" y1="48" x2="69" y2="44" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : expression === 'thinking' ? (
            <>
              <circle cx="58" cy="46" r="3" fill="#111827" />
              <circle cx="71" cy="45" r="4.5" fill="#111827" />
              <line x1="55" y1="36" x2="62" y2="39" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
              <line x1="75" y1="35" x2="68" y2="35" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="58" cy="46" r="3.5" fill="#111827" />
              <circle cx="72" cy="46" r="3.5" fill="#111827" />
            </>
          )}

          {/* Tongue/Mouth */}
          {expression === 'happy' ? (
            <>
              {/* Red Tongue */}
              <path d="M 65 56 L 65 64 Q 63 66 62 64 M 65 60 Q 67 65 68 64" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M 61 54 Q 65 58 69 54" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />
            </>
          ) : expression === 'sad' ? (
            <path d="M 62 57 Q 65 54 68 57" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />
          ) : (
            <path d="M 62 55 Q 65 58 68 55" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />
          )}

          {/* Cheek pink dots */}
          <circle cx="51" cy="51" r="2.5" fill="#f43f5e" fillOpacity="0.5" />
          <circle cx="79" cy="51" r="2.5" fill="#f43f5e" fillOpacity="0.5" />
        </g>
      </svg>
    );
  };

  // 3. Ruby the Gem SVG
  const renderRubyGem = () => {
    return (
      <svg width="100%" height="100%" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Glowing aura */}
        <circle cx="60" cy="55" r="32" fill="#fda4af" fillOpacity="0.25" />
        {/* Shadow */}
        <ellipse cx="60" cy="110" rx="20" ry="4" fill="#cbd5e1" />

        {/* Floating crystalline geometry */}
        <g>
          {/* Main diamond facets assembly */}
          {/* Top flat facet */}
          <polygon points="40,32 80,32 95,50 63,50 25,50" fill="#f43f5e" stroke="#be123c" strokeWidth="1.5" />
          {/* Central bottom facet */}
          <polygon points="25,50 60,50 60,98 25,50" fill="#e11d48" stroke="#be123c" strokeWidth="1.5" />
          <polygon points="95,50 60,50 60,98 95,50" fill="#fda4af" stroke="#be123c" strokeWidth="1.5" />
          {/* Reflective top facets */}
          <polygon points="40,32 60,32 63,50 40,32" fill="#ffe4e6" stroke="#be123c" strokeWidth="0.8" />
          <polygon points="80,32 60,32 63,50 80,32" fill="#fb7185" stroke="#be123c" strokeWidth="0.8" />

          {/* Face positioned beautifully on the front facet */}
          <g transform="translate(0, 4)">
            {/* Eyes */}
            {expression === 'happy' ? (
              <>
                <path d="M 46 54 Q 50 49 54 54" stroke="#ffe4e6" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 66 54 Q 70 49 74 54" stroke="#ffe4e6" strokeWidth="3" strokeLinecap="round" fill="none" />
              </>
            ) : expression === 'sad' ? (
              <>
                <path d="M 48 55 Q 51 51 54 55" stroke="#ffe4e6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M 66 55 Q 69 51 72 55" stroke="#ffe4e6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                {/* Micro cry tears */}
                <circle cx="48" cy="62" r="2" fill="#38bdf8" />
                <circle cx="72" cy="62" r="2" fill="#38bdf8" />
              </>
            ) : expression === 'thinking' ? (
              <>
                <ellipse cx="50" cy="54" rx="3.5" ry="5.5" fill="#ffe4e6" />
                <ellipse cx="70" cy="53" rx="3" ry="4" fill="#ffe4e6" />
                <line x1="45" y1="46" x2="55" y2="48" stroke="#be123c" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="75" y1="46" x2="65" y2="45" stroke="#be123c" strokeWidth="2.5" strokeLinecap="round" />
              </>
            ) : (
              // Normal shining eyes
              <>
                <ellipse cx="50" cy="55" rx="3.5" ry="5.5" fill="#ffe4e6" />
                <ellipse cx="70" cy="55" rx="3.5" ry="5.5" fill="#ffe4e6" />
                {/* Small sparkles in eyes */}
                <circle cx="51.5" cy="53" r="1.2" fill="#9f1239" />
                <circle cx="71.5" cy="53" r="1.2" fill="#9f1239" />
              </>
            )}

            {/* Elegant smiling mouth */}
            {expression === 'happy' ? (
              <path d="M 54 64 Q 60 70 66 64" fill="none" stroke="#ffe4e6" strokeWidth="2.5" strokeLinecap="round" />
            ) : expression === 'sad' ? (
              <path d="M 56 65 Q 60 61 64 65" fill="none" stroke="#ffe4e6" strokeWidth="2.5" strokeLinecap="round" />
            ) : (
              <line x1="56" y1="64" x2="64" y2="64" stroke="#ffe4e6" strokeWidth="2.5" strokeLinecap="round" />
            )}
            
            {/* Soft pink cheeks */}
            <circle cx="44" cy="59" r="2" fill="#ff85a2" />
            <circle cx="76" cy="59" r="2" fill="#ff85a2" />
          </g>
        </g>
      </svg>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center relative select-none">
      {/* Dynamic Animated speech bubble */}
      {speechBubble && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="absolute -top-14 bg-white text-slate-800 text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-lg border border-slate-100 z-10 max-w-[210px] text-center"
        >
          {speechBubble}
          {/* Small Speech Bubble arrow */}
          <div className="absolute left-1/2 -bottom-1.5 w-3 h-3 bg-white transform -translate-x-1/2 rotate-45 border-r border-b border-slate-100" />
        </motion.div>
      )}

      {/* Mascot SVG inside an ambient bouncing container to mimic Duolingo lively feel */}
      <motion.div
        animate={animated ? {
          y: expression === 'happy' ? [0, -14, 0, -14, 0] : [0, -6, 0],
          scale: expression === 'happy' ? [1, 1.08, 1, 1.08, 1] : 1
        } : {}}
        transition={animated ? {
          y: {
            repeat: Infinity,
            duration: expression === 'happy' ? 1.5 : 3,
            ease: "easeInOut"
          },
          scale: {
            repeat: expression === 'happy' ? 2 : 0,
            duration: 0.6
          }
        } : {}}
        style={{ width: size, height: size }}
        className="cursor-pointer"
        id={`mascot-avatar-${id}`}
      >
        {renderMascotSVG()}
      </motion.div>
    </div>
  );
}
