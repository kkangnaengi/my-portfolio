import { Box, Chip } from '@mui/material';

/**
 * 기술 스택 뱃지 목록
 *
 * Props:
 * @param {string[]} items - 기술 이름 목록 [Optional, 기본값: []]
 *
 * Example usage:
 * <TechBadges items={ ['React'] } />
 */
export default function TechBadges({ items = [] }) {
  return (
    <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, m: 0, p: 0, listStyle: 'none' }}>
      { items.map((item) => (
        <Box component="li" key={ item }>
          <Chip label={ item } size="small" variant="outlined" sx={{ borderColor: 'var(--color-border)' }} />
        </Box>
      )) }
    </Box>
  );
}
