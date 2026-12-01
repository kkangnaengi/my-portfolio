import { Box } from '@mui/material';

/**
 * 프로젝트 카드가 놓이는 넓은 밭
 *
 * Props:
 * @param {node} children - 밭에 놓을 카드들 [Required]
 *
 * Example usage:
 * <FarmField>...</FarmField>
 */
export default function FarmField({ children }) {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        p: { xs: 1.5, md: 3 },
        border: '4px solid #4A2E1B',
        borderRadius: 4,
        background: 'repeating-linear-gradient(100deg, #8FBC43 0 36px, #7FAE36 36px 72px)',
      }}
    >
      <Box
        component="h2"
        sx={{
          alignSelf: 'center',
          m: 0,
          px: 3,
          py: 0.75,
          border: '3px solid #4A2E1B',
          borderRadius: 2,
          bgcolor: '#FFF3C4',
          color: '#4A2E1B',
          fontSize: { xs: '1rem', md: '1.2rem' },
        }}
      >
        🚜 프로젝트 밭
      </Box>
      { children }
    </Box>
  );
}
