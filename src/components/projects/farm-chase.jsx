import { Box } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import KkangnaengiCharacter from './kkangnaengi-character';

const hop = keyframes`
  0%, 100% { translate: 0 0; rotate: -12deg; }
  50% { translate: -6px -14px; rotate: -4deg; }
`;

/** 옥수수가 왼쪽으로 달리므로 배경은 오른쪽으로 흘러간다 */
const scrollGround = keyframes`
  from { background-position-x: 0; }
  to { background-position-x: 56px; }
`;

const drop = keyframes`
  from { translate: 0 0; opacity: 1; }
  to { translate: 90px 0; opacity: 0; }
`;

/** 도망가는 옥수수들: 위치(%), 크기 비율, 뛰는 박자(초) */
const CORNS = [
  { left: '8%', scale: 1, delay: 0 },
  { left: '42%', scale: 0.7, delay: 0.17 },
  { left: '66%', scale: 0.55, delay: 0.34 },
];

const NO_MOTION = { '@media (prefers-reduced-motion: reduce)': { animation: 'none' } };

/**
 * 옥수수들이 도망가는 로딩 애니메이션 (따라가는 사람은 방문자)
 *
 * Props:
 * @param {boolean} isCompact - 작은 크기 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <FarmChase isCompact />
 */
export default function FarmChase({ isCompact = false }) {
  const size = isCompact ? 64 : 110;

  return (
    <Box
      aria-hidden="true"
      sx={{ position: 'relative', width: '100%', maxWidth: isCompact ? 220 : 380, height: size * 1.55 }}
    >
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 18,
          border: '3px solid #4A2E1B',
          borderRadius: 999,
          background: 'repeating-linear-gradient(110deg, #B97A45 0 28px, #9A5F31 28px 56px)',
          animation: `${scrollGround} 0.35s linear infinite`,
          ...NO_MOTION,
        }}
      />
      { CORNS.map(({ left, scale, delay }) => (
        <Box
          key={ left }
          sx={{
            position: 'absolute',
            left,
            bottom: 12,
            width: size * scale,
            rotate: '-12deg',
            animation: `${hop} 0.5s ease-in-out ${delay}s infinite`,
            ...NO_MOTION,
          }}
        >
          <KkangnaengiCharacter size="100%" isRunning />
        </Box>
      )) }
      { [0, 0.3, 0.6].map((delay) => (
        <Box
          key={ delay }
          sx={{
            position: 'absolute',
            left: '72%',
            bottom: 16,
            width: 10,
            height: 8,
            borderRadius: 999,
            border: '2px solid #4A2E1B',
            bgcolor: '#FFD84D',
            opacity: 0,
            animation: `${drop} 0.9s linear ${delay}s infinite`,
            ...NO_MOTION,
          }}
        />
      )) }
    </Box>
  );
}
