import { Box } from '@mui/material';
import { FARM_NAME } from '../../utils/farm-info';
import { INK } from '../../utils/cartoon-style';

/** 글자 둘레의 굵은 외곽선과 입체 그림자 */
function getOutline(width) {
  const ring = Array.from({ length: 16 }, (_, index) => {
    const angle = (index / 16) * Math.PI * 2;
    return `${(Math.cos(angle) * width).toFixed(1)}px ${(Math.sin(angle) * width).toFixed(1)}px 0 ${INK}`;
  });
  return [...ring, `0 ${width * 2.4}px 0 ${INK}`].join(', ');
}

const WORD_COLORS = ['#FFD02B', '#8FD13A'];

/**
 * 레트로 간판 모양의 농장 이름
 *
 * Props:
 * @param {string} component - 사용할 HTML 태그 [Optional, 기본값: 'div']
 * @param {object} sx - 추가 스타일 (글자 크기 등) [Optional]
 *
 * Example usage:
 * <FarmTitle component="h1" />
 */
export default function FarmTitle({ component = 'div', sx }) {
  return (
    <Box
      component={ component }
      sx={{
        m: 0,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        columnGap: '0.35em',
        fontFamily: 'var(--font-logo)',
        fontWeight: 400,
        letterSpacing: 1,
        lineHeight: 1.15,
        textShadow: { xs: getOutline(2.5), md: getOutline(4) },
        ...sx,
      }}
    >
      { FARM_NAME.split(' ').map((word, index) => (
        <Box component="span" key={ word } sx={{ color: WORD_COLORS[index % WORD_COLORS.length] }}>
          { word }
        </Box>
      )) }
    </Box>
  );
}
