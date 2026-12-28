import React from 'react';
import { motion } from 'framer-motion';

/**
 * Draws a dashed animated line between two nodes on the schematic canvas.
 * fromX/fromY and toX/toY are the same offset values as the nodes (relative to canvas center).
 * We convert them to absolute SVG % positions assuming the canvas is 100vw x 100vh.
 */
export default function DataFlowLine({ fromX, fromY, toX, toY, active, isMalicious, id }) {
  if (!active) return null;

  // Canvas center in pixels (assumed 1400 x 900 virtual canvas, scaled to viewport)
  // We use percentage units so lines scale with the viewport naturally.
  const CX = 50; // 50% = center
  const CY = 50;

  // Convert offset coords to percentage. 1 unit ≈ 0.065% of canvas width (empirical)
  const scale = 0.06;
  const x1 = CX + fromX * scale;
  const y1 = CY + fromY * scale;
  const x2 = CX + toX * scale;
  const y2 = CY + toY * scale;

  const strokeColor = isMalicious ? '#ef4444' : '#3b82f6';
  const strokeGlow = isMalicious ? 'rgba(239,68,68,0.6)' : 'rgba(59,130,246,0.6)';

  // Bezier control points: horizontal midpoint curve
  const cx1 = x1 + (x2 - x1) * 0.5;
  const cy1 = y1;
  const cx2 = x1 + (x2 - x1) * 0.5;
  const cy2 = y2;

  const pathD = `M ${x1}% ${y1}% C ${cx1}% ${cy1}%, ${cx2}% ${cy2}%, ${x2}% ${y2}%`;

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex: 2,
      }}
    >
      <defs>
        <filter id={`glow-${id}-${isMalicious ? 'r' : 'b'}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glow shadow line */}
      <path
        d={pathD}
        stroke={strokeGlow}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        filter={`url(#glow-${id}-${isMalicious ? 'r' : 'b'})`}
        opacity={0.3}
      />

      {/* Base dim line */}
      <path
        d={pathD}
        stroke={strokeColor}
        strokeWidth="1.5"
        fill="none"
        opacity={0.2}
        strokeLinecap="round"
      />

      {/* Animated dashed flow packets */}
      <motion.path
        d={pathD}
        stroke={strokeColor}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="8 18"
        initial={{ strokeDashoffset: 60 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: isMalicious ? 1.2 : 2.0,
        }}
      />
    </svg>
  );
}
