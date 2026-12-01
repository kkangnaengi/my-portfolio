import { createTheme } from '@mui/material/styles';

/**
 * 옥수수 농장 컨셉 테마.
 * 시스템 다크모드(prefers-color-scheme)를 자동으로 따릅니다.
 * 컴포넌트에서는 index.css 의 --color-* 변수를 사용합니다.
 */
const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'media' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#4A2E1B', contrastText: '#FFF9E8' },
        secondary: { main: '#FFF0B8' },
        background: { default: '#FFF9E8', paper: '#FFFEF8' },
        text: { primary: '#3B2414', secondary: '#6B5340' },
        divider: '#E6D3A8',
      },
    },
    dark: {
      palette: {
        primary: { main: '#FFE08A', contrastText: '#1E1A12' },
        secondary: { main: '#3A3320' },
        background: { default: '#1E1A12', paper: '#2A2418' },
        text: { primary: '#FFF3D6', secondary: '#D6C49E' },
        divider: '#4A3F27',
      },
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999 } } },
  },
  spacing: 8,
});

export default theme;
