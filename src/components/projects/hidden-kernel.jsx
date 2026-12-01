import { Box, ButtonBase } from '@mui/material';
import { keyframes } from '@mui/material/styles';

const wiggle = keyframes`
  0%, 80%, 100% { rotate: 0deg; }
  85% { rotate: -18deg; }
  92% { rotate: 18deg; }
`;

/**
 * 상세페이지 곳곳에 숨겨둔 옥수수 찾기 버튼
 *
 * Props:
 * @param {boolean} isCollected - 이미 찾았는지 여부 [Required]
 * @param {function} onCollect - 찾기 함수 [Required]
 *
 * Example usage:
 * <HiddenKernel isCollected={ false } onCollect={ collect } />
 */
export default function HiddenKernel({ isCollected, onCollect }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, py: 2 }}>
      <ButtonBase
        onClick={ onCollect }
        disabled={ isCollected }
        aria-label={ isCollected ? '이미 찾은 옥수수' : '숨은 옥수수 찾기' }
        sx={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          fontSize: '2.5rem',
          border: '2px dashed var(--color-border)',
          opacity: isCollected ? 0.6 : 1,
          animation: isCollected ? 'none' : `${wiggle} 2.4s ease-in-out infinite`,
          transition: 'transform 0.15s',
          '&:active': { transform: 'scale(0.85)' },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        { isCollected ? '✅' : '🌽' }
      </ButtonBase>
      <Box aria-live="polite" sx={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
        { isCollected ? '옥수수를 바구니에 담았어요!' : '앗, 숨어 있던 옥수수다! 눌러서 데려오세요.' }
      </Box>
    </Box>
  );
}
