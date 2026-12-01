import { Box, Dialog, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DesignerCard from './designer-card';

/**
 * 마지막 깡냉이를 주운 순간 디자이너 카드를 띄우는 팝업
 *
 * Props:
 * @param {boolean} isOpen - 팝업 열림 여부 [Required]
 * @param {function} onClose - 닫기 함수 [Required]
 * @param {object[]} projects - 프로젝트 목록 [Required]
 *
 * Example usage:
 * <DesignerRevealDialog isOpen={ isOpen } onClose={ close } projects={ projects } />
 */
export default function DesignerRevealDialog({ isOpen, onClose, projects }) {
  return (
    <Dialog
      open={ isOpen }
      onClose={ onClose }
      fullWidth
      maxWidth="sm"
      aria-label="농장 주인을 만났어요"
      slotProps={{ paper: { sx: { bgcolor: 'transparent', boxShadow: 'none', backgroundImage: 'none', m: 2, width: '100%' } } }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
        <IconButton
          onClick={ onClose }
          aria-label="닫기"
          sx={{ bgcolor: '#FFFFFF', color: '#111111', '&:hover': { bgcolor: '#FFF3C4' } }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <DesignerCard projects={ projects } />
    </Dialog>
  );
}
