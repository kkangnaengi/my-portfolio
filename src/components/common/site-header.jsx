import { NavLink } from 'react-router-dom';
import { AppBar, Box, Button, Container, Toolbar } from '@mui/material';
import { FARM_NAME } from '../../utils/farm-info';

const MENUS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
];

/**
 * 상단 네비게이션 헤더 (React Router NavLink 사용)
 *
 * Example usage:
 * <SiteHeader />
 */
export default function SiteHeader() {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={ 0 }
      sx={{ bgcolor: 'var(--color-header)', color: 'var(--color-header-text)', borderBottom: '4px solid #FFD02B' }}
    >
      <Container maxWidth="md" sx={{ px: { xs: 2, md: 3 } }}>
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 1 }}>
          <Box sx={{ fontFamily: 'var(--font-logo)', fontSize: { xs: '0.82rem', sm: '1.2rem', md: '1.5rem' }, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
            🌽 { FARM_NAME }
          </Box>
          <Box sx={{ display: 'flex', gap: { xs: 0, md: 1 } }}>
            { MENUS.map(({ label, to }) => (
              <Button
                key={ to }
                component={ NavLink }
                to={ to }
                end={ to === '/' }
                color="inherit"
                sx={{
                  fontSize: { xs: '0.68rem', sm: '0.85rem', md: '0.95rem' },
                  minWidth: 0,
                  whiteSpace: 'nowrap',
                  px: { xs: 0.5, sm: 1, md: 2 },
                  borderBottom: '2px solid transparent',
                  borderRadius: 0,
                  '&:hover': { color: '#FFD02B', bgcolor: 'transparent' },
                  '&.active': { borderBottomColor: '#FFD02B', fontWeight: 700 },
                }}
              >
                { label }
              </Button>
            )) }
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
