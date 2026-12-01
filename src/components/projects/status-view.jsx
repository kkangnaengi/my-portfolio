import { Box, Button } from '@mui/material';
import FarmChase from './farm-chase';
import KkangnaengiCharacter from './kkangnaengi-character';

/**
 * 로딩 · 오류 · 빈 목록 안내 화면
 *
 * Props:
 * @param {string} message - 안내 문구 [Required]
 * @param {boolean} isLoading - 추격 애니메이션 표시 여부 [Optional, 기본값: false]
 * @param {string} actionLabel - 버튼 문구 [Optional]
 * @param {function} onAction - 버튼 클릭 함수 [Optional]
 *
 * Example usage:
 * <StatusView message="불러오는 중" isLoading />
 */
export default function StatusView({ message, isLoading = false, actionLabel, onAction }) {
  return (
    <Box role="status" sx={{ width: '100%', py: 8, px: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, textAlign: 'center', borderRadius: 4, bgcolor: 'var(--color-bg-primary)' }}>
      { isLoading ? <FarmChase /> : <KkangnaengiCharacter size={ 96 } /> }
      <Box>{ message }</Box>
      { onAction && (
        <Button variant="outlined" onClick={ onAction }>
          { actionLabel }
        </Button>
      ) }
    </Box>
  );
}
