import { Box } from '@mui/material';
import { INK } from '../../utils/cartoon-style';

/** 하늘의 햇살 줄기 각도 */
const RAYS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

/** 옥수수 줄기의 가로 위치와 세로 위치 */
const STALKS = [
  [24, 300], [82, 318], [142, 302],
  [658, 302], [718, 318], [776, 300],
];

/**
 * 빨간 농장 배경: 햇살 하늘 · 빨간 헛간 · 사일로 · 울타리 · 나무통 · 옥수수밭
 *
 * Example usage:
 * <FarmBackground />
 */
export default function FarmBackground() {
  return (
    <Box
      component="svg"
      viewBox="0 0 800 360"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    >
      <rect width="800" height="360" fill="#C52F22" />
      <g fill="#D8432C" transform="translate(400 230)">
        { RAYS.map((angle) => (
          <path key={ angle } d="M0 0 L-70 -520 H70 Z" transform={ `rotate(${angle})` } />
        )) }
      </g>

      <g stroke={ INK } strokeWidth="3.5" strokeLinejoin="round">
        {/* 사일로 */}
        <path d="M530 270 V168 Q558 128 586 168 V270 Z" fill="#E9D9B4" />
        <path d="M530 168 Q558 128 586 168 Z" fill="#8E1F17" />
        <path d="M530 198 H586 M530 232 H586" fill="none" />
        {/* 헛간 */}
        <path d="M306 270 V206 L326 168 L400 138 L474 168 L494 206 V270 Z" fill="#A5231A" />
        <path d="M296 210 L320 164 L400 130 L480 164 L504 210 L486 214 L466 176 L400 149 L334 176 L314 214 Z" fill="#FFF3D6" />
        <rect x="382" y="172" width="36" height="30" rx="3" fill="#5A1510" />
        <path d="M400 172 V202 M382 187 H418" fill="none" stroke="#FFF3D6" />
        <path d="M358 270 V214 H442 V270 Z" fill="#7C1A13" />
        <path d="M358 214 L400 270 L442 214 M358 270 L400 214 L442 270 M400 214 V270" fill="none" stroke="#FFF3D6" strokeWidth="5" />
        <path d="M320 214 V268 M340 200 V268 M460 200 V268 M480 214 V268" fill="none" stroke="#7C1A13" strokeWidth="3" />
      </g>

      <path d="M0 262 Q180 226 330 264 T800 248 V360 H0 Z" fill="#4E8F27" stroke={ INK } strokeWidth="3.5" />

      {/* 울타리 */}
      <g fill="none" strokeLinecap="round">
        <path d="M170 270 H300 M170 288 H300 M500 270 H630 M500 288 H630 M182 256 V302 M224 256 V302 M266 256 V302 M534 256 V302 M576 256 V302 M618 256 V302" stroke={ INK } strokeWidth="11" />
        <path d="M170 270 H300 M170 288 H300 M500 270 H630 M500 288 H630 M182 256 V302 M224 256 V302 M266 256 V302 M534 256 V302 M576 256 V302 M618 256 V302" stroke="#FFF3D6" strokeWidth="5" />
      </g>

      <path d="M0 316 Q400 288 800 316 V360 H0 Z" fill="#C9822F" stroke={ INK } strokeWidth="3.5" />
      <path d="M40 346 Q400 318 760 346" fill="none" stroke="#9C5C1E" strokeWidth="6" strokeLinecap="round" strokeDasharray="30 22" />

      {/* 나무통 */}
      <g stroke={ INK } strokeWidth="3.5" strokeLinejoin="round">
        <path d="M588 268 H632 Q644 292 632 318 H588 Q576 292 588 268 Z" fill="#9A5B2B" />
        <path d="M582 281 H638 M582 305 H638" fill="none" stroke="#4A3527" strokeWidth="6" />
        <ellipse cx="610" cy="268" rx="22" ry="6" fill="#FFD435" />
      </g>

      { STALKS.map(([x, y]) => (
        <g key={ x } transform={ `translate(${x} ${y})` } stroke={ INK } strokeWidth="3" strokeLinejoin="round">
          <path d="M0 22 V-76" fill="none" stroke="#2F6B17" strokeWidth="7" strokeLinecap="round" />
          <path d="M0 0 Q-36 -10 -40 -44 Q-10 -34 0 0 Z M0 -26 Q36 -34 38 -70 Q8 -58 0 -26 Z" fill="#6DAE2E" />
          <ellipse cx="-9" cy="-48" rx="9" ry="20" fill="#FFC71F" transform="rotate(-24 -9 -48)" />
        </g>
      )) }

      {/* 도망가며 흘린 알갱이 */}
      <g fill="#FFD435" stroke={ INK } strokeWidth="2">
        <rect x="372" y="330" width="12" height="9" rx="4.5" transform="rotate(-18 378 334)" />
        <rect x="406" y="342" width="12" height="9" rx="4.5" transform="rotate(14 412 346)" />
        <rect x="442" y="328" width="12" height="9" rx="4.5" transform="rotate(-8 448 332)" />
      </g>
    </Box>
  );
}
