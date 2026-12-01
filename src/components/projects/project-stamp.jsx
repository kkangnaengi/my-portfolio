import { Box } from '@mui/material';
import { keyframes } from '@mui/material/styles';

const stampIn = keyframes`
  0% { opacity: 0; scale: 2.2; }
  70% { opacity: 1; scale: 0.9; }
  100% { opacity: 1; scale: 1; }
`;

/** 프로젝트마다 돌아가며 쓰는 스탬프 모양 */
const STAMPS = [
  { label: 'PICK ME!', color: '#D9381E', rotate: -14, radius: '50%', border: '4px double', isRound: true },
  { label: 'FRESH!', color: '#1F5FBF', rotate: 10, radius: '4px', border: '3px solid', isRound: false },
  { label: 'HARVEST', color: '#2E7D32', rotate: -6, radius: '999px', border: '3px dashed', isRound: false },
  { label: 'ORGANIC', color: '#7B2D8E', rotate: 14, radius: '0', border: '5px double', isRound: false },
  { label: 'YUMMY!', color: '#B35C00', rotate: -18, radius: '40% 12%', border: '3px solid', isRound: false },
  { label: 'KERNEL', color: '#006D77', rotate: 8, radius: '50%', border: '3px dotted', isRound: true },
];

/**
 * 도장 모양 스탬프
 *
 * Props:
 * @param {number} variant - 스탬프 종류를 고르는 번호 [Required]
 * @param {object} sx - 위치 등 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProjectStamp variant={ 1 } />
 */
export default function ProjectStamp({ variant, sx }) {
  const { label, color, rotate, radius, border, isRound } = STAMPS[Math.abs(variant) % STAMPS.length];

  return (
    <Box
      className="project-stamp"
      aria-hidden="true"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: isRound ? { xs: 76, md: 88 } : 'auto',
        height: isRound ? { xs: 76, md: 88 } : 'auto',
        px: isRound ? 0 : 1.5,
        py: isRound ? 0 : 0.5,
        border,
        borderColor: color,
        borderRadius: radius,
        color,
        bgcolor: 'rgba(255, 255, 255, 0.9)',
        fontSize: { xs: '0.7rem', md: '0.8rem' },
        fontWeight: 700,
        letterSpacing: 1.5,
        rotate: `${rotate}deg`,
        pointerEvents: 'none',
        animation: `${stampIn} 0.45s ease-out 0.35s both`,
        transition: 'transform 0.25s',
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        ...sx,
      }}
    >
      { label }
    </Box>
  );
}
