import { useEffect } from 'react';
import { Box, Button } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import FarmChase from '../projects/farm-chase';
import FarmTitle from '../projects/farm-title';

const DURATION = 2600;

const fill = keyframes`
  from { width: 0; }
  to { width: 100%; }
`;

/**
 * 사이트에 처음 들어올 때 보여주는 로딩 화면
 *
 * Props:
 * @param {function} onFinish - 로딩이 끝나거나 건너뛸 때 실행 [Required]
 *
 * Example usage:
 * <FarmSplash onFinish={ close } />
 */
export default function FarmSplash({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, DURATION);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <Box
      role="status"
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2.5,
        px: 3,
        textAlign: 'center',
        background: 'repeating-conic-gradient(from 0deg at 50% 55%, #C52F22 0deg 15deg, #D8432C 15deg 30deg)',
        color: '#4A2E1B',
      }}
    >
      <FarmTitle sx={{ fontSize: { xs: '2.4rem', md: '4rem' } }} />
      <FarmChase />
      <Box sx={{ px: 2, py: 0.75, borderRadius: 999, bgcolor: '#FFFFFF', fontWeight: 700, wordBreak: 'keep-all' }}>
        옥수수가 도망가고 있어요...
      </Box>
      <Box sx={{ width: '100%', maxWidth: 280, height: 14, border: '3px solid #4A2E1B', borderRadius: 999, overflow: 'hidden', bgcolor: '#FFFFFF' }}>
        <Box sx={{ height: '100%', bgcolor: '#FFC928', animation: `${fill} ${DURATION}ms linear both` }} />
      </Box>
      <Button size="small" onClick={ onFinish } sx={{ color: '#4A2E1B', bgcolor: 'rgba(255, 255, 255, 0.85)', '&:hover': { bgcolor: '#FFFFFF' } }}>
        건너뛰기
      </Button>
    </Box>
  );
}
