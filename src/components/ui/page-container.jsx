import { Box, Container } from '@mui/material';

/**
 * 반응형 중앙정렬 페이지 컨테이너
 *
 * Props:
 * @param {node} children - 페이지 내용 [Required]
 * @param {string} maxWidth - 최대 너비 (sm, md, lg, xl) [Optional, 기본값: 'md']
 *
 * Example usage:
 * <PageContainer>...</PageContainer>
 */
export default function PageContainer({ children, maxWidth = 'md' }) {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 2, md: 4 },
      }}
    >
      <Container
        maxWidth={ maxWidth }
        sx={{ py: 4, px: { xs: 2, md: 3 }, display: 'flex', flexDirection: 'column', gap: 3 }}
      >
        { children }
      </Container>
    </Box>
  );
}
