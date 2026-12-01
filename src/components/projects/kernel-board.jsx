import { Box, Button, LinearProgress } from '@mui/material';
import KkangnaengiCharacter from './kkangnaengi-character';

/**
 * 옥수수 찾기 현황판. 모두 모으면 농장 주인을 만날 수 있다.
 *
 * Props:
 * @param {number} total - 전체 프로젝트 수 [Required]
 * @param {number} found - 찾은 옥수수 수 [Required]
 * @param {function} onReset - 다시 찾기 [Required]
 *
 * Example usage:
 * <KernelBoard total={ 2 } found={ 1 } onReset={ reset } />
 */
export default function KernelBoard({ total, found, onReset }) {
  const isComplete = total > 0 && found >= total;

  return (
    <Box
      aria-live="polite"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: 2,
        border: '2px dashed',
        borderColor: isComplete ? 'var(--color-accent)' : 'var(--color-border)',
        borderRadius: 2,
        bgcolor: 'var(--color-bg-primary)',
      }}
    >
      { isComplete && <KkangnaengiCharacter size={ 80 } sx={{ flexShrink: 0 }} /> }
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box sx={{ fontWeight: 700 }}>
          { isComplete ? '옥수수를 모두 모았어요! 🎉' : `🌽 찾은 옥수수 ${found} / ${total}` }
        </Box>
        <Box sx={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          { isComplete
            ? '이제 농장 주인을 만날 수 있어요.'
            : '프로젝트 상세페이지 곳곳에 옥수수가 숨어 있어요. 모두 모으면 농장 주인을 만날 수 있어요.' }
        </Box>
        <LinearProgress
          variant="determinate"
          value={ total ? (found / total) * 100 : 0 }
          aria-label="옥수수 찾기 진행률"
          sx={{
            height: 8,
            borderRadius: 4,
            bgcolor: 'var(--color-secondary)',
            '& .MuiLinearProgress-bar': { bgcolor: '#FFC928' },
          }}
        />
        { found > 0 && (
          <Button size="small" onClick={ onReset } sx={{ alignSelf: 'flex-end' }}>
            처음부터 다시 찾기
          </Button>
        ) }
      </Box>
    </Box>
  );
}
