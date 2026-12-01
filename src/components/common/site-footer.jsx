import { Box } from '@mui/material';
import { FARM_NAME } from '../../utils/farm-info';

/**
 * 하단 푸터
 *
 * Example usage:
 * <SiteFooter />
 */
export default function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        textAlign: 'center',
        fontSize: '0.875rem',
        bgcolor: 'var(--color-header)',
        color: 'var(--color-header-text)',
        borderTop: '4px solid #FFD02B',
      }}
    >
      🌽 © 2026 { FARM_NAME }. All rights reserved.
    </Box>
  );
}
