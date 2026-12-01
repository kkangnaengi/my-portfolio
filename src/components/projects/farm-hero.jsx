import { Box } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import FarmBackground from './farm-background';
import FarmTitle from './farm-title';
import FarmerCharacter from './farmer-character';
import KkangnaengiCharacter from './kkangnaengi-character';
import { FARM_STORY } from '../../utils/farm-info';

const run = keyframes`
  0%, 100% { translate: 0 0; rotate: -12deg; }
  50% { translate: -6px -12px; rotate: -6deg; }
`;

const chase = keyframes`
  0%, 100% { translate: 0 -8px; }
  50% { translate: -4px 0; }
`;

/** 함께 도망가는 작은 옥수수들 */
const LITTLE_CORNS = [
  { left: { xs: '2%', md: '12%' }, bottom: 44, delay: '0.15s' },
  { left: { xs: '43%', md: '46%' }, bottom: 6, delay: '0.35s' },
];

const NO_MOTION = { '@media (prefers-reduced-motion: reduce)': { animation: 'none' } };

/**
 * 농장 대문: 이름과 소개, 도망가는 옥수수들과 쫓아가는 농장 주인
 *
 * Props:
 * @param {node} children - 소개 아래에 놓을 버튼 등 [Optional]
 *
 * Example usage:
 * <FarmHero />
 */
export default function FarmHero({ children }) {
  return (
    <Box
      component="header"
      sx={{
        position: 'relative',
        flexShrink: 0,
        width: '100%',
        height: { xs: 500, sm: 500, md: 540 },
        overflow: 'hidden',
        border: '4px solid #4A2E1B',
        borderRadius: 4,
        color: '#4A2E1B',
        textAlign: 'center',
      }}
    >
      <FarmBackground />
      <Box sx={{ position: 'relative', px: 2, pt: { xs: 2, md: 3 }, wordBreak: 'keep-all' }}>
        <Box
          sx={{
            display: 'inline-block',
            px: 2,
            py: 0.5,
            border: '3px solid #4A2E1B',
            borderRadius: 999,
            bgcolor: '#FFD02B',
            fontSize: { xs: '0.8rem', md: '0.95rem' },
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          🌽 FIND YOUR KKANGNAENGI
        </Box>
        <FarmTitle component="h1" sx={{ my: { xs: 1.5, md: 2 }, fontSize: { xs: '2.1rem', sm: '3.2rem', md: '4.2rem' } }} />
        <Box
          sx={{
            display: 'inline-block',
            maxWidth: 640,
            px: 2,
            py: 1,
            borderRadius: 2,
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            fontSize: { xs: '0.85rem', md: '1rem' },
            lineHeight: 1.6,
          }}
        >
          { FARM_STORY.map((line) => (
            <Box key={ line }>{ line }</Box>
          )) }
        </Box>
        { children && <Box sx={{ mt: 1.5 }}>{ children }</Box> }
      </Box>

      { LITTLE_CORNS.map(({ left, bottom, delay }) => (
        <Box
          key={ delay }
          sx={{
            position: 'absolute',
            left,
            bottom,
            width: { xs: 52, md: 72 },
            rotate: '-12deg',
            animation: `${run} 0.55s ease-in-out ${delay} infinite`,
            ...NO_MOTION,
          }}
        >
          <KkangnaengiCharacter size="100%" isRunning />
        </Box>
      )) }
      <Box
        sx={{
          position: 'absolute',
          bottom: 12,
          left: { xs: '18%', md: '27%' },
          width: { xs: 96, md: 140 },
          animation: `${run} 0.6s ease-in-out infinite`,
          rotate: '-12deg',
          ...NO_MOTION,
        }}
      >
        <KkangnaengiCharacter size="100%" isRunning />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          bottom: 12,
          right: { xs: '5%', md: '23%' },
          width: { xs: 100, md: 140 },
          animation: `${chase} 0.6s ease-in-out infinite`,
          ...NO_MOTION,
        }}
      >
        <FarmerCharacter />
      </Box>
    </Box>
  );
}
