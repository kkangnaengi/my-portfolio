import { useId } from 'react';
import { Box } from '@mui/material';
import CartoonEyes from './cartoon-eyes';
import CartoonGlove from './cartoon-glove';
import { INK, STICKER_FILTER } from '../../utils/cartoon-style';

const COB = 'M70 14 C98 16 111 50 111 84 C111 115 95 136 70 136 C45 136 29 115 29 84 C29 50 42 16 70 14 Z';

/** 옥수수 알갱이 격자: 줄마다 반 칸씩 어긋난다 */
const KERNELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((row) => (
  [0, 1, 2, 3, 4, 5, 6].map((col) => ({
    key: `${row}-${col}`,
    x: 25 + col * 14 + (row % 2) * 7,
    y: 16 + row * 12,
  }))
));

/** 서 있을 때와 달릴 때의 팔다리 */
const POSES = {
  standing: {
    legs: 'M56 128 Q53 142 48 152 M84 128 Q87 142 92 152',
    arms: 'M36 94 Q16 96 15 111 M104 92 Q129 88 124 68',
    shoes: [{ x: 42, y: 156, angle: 0, flip: 1 }, { x: 98, y: 156, angle: 0, flip: -1 }],
    gloves: [{ x: 14, y: 120, angle: 180 }, { x: 123, y: 57, angle: 8 }],
  },
  running: {
    legs: 'M56 128 Q42 134 32 148 M86 128 Q104 156 123 147',
    arms: 'M36 92 Q16 100 15 80 M104 90 Q123 86 127 98',
    shoes: [{ x: 27, y: 153, angle: -22, flip: 1 }, { x: 129, y: 142, angle: -42, flip: -1 }],
    gloves: [{ x: 14, y: 69, angle: -14 }, { x: 128, y: 107, angle: 168 }],
  },
};

/**
 * 깡냉이 캐릭터: 레트로 만화풍 옥수수 (SVG 직접 제작)
 *
 * Props:
 * @param {number|string} size - 가로 크기(px 또는 CSS 값) [Optional, 기본값: 120]
 * @param {object} sx - 추가 스타일 [Optional]
 * @param {boolean} isRunning - 도망치는(달리는) 자세 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <KkangnaengiCharacter size={ 96 } />
 */
export default function KkangnaengiCharacter({ size = 120, sx, isRunning = false }) {
  const clipId = `cob-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const pose = isRunning ? POSES.running : POSES.standing;

  return (
    <Box
      component="svg"
      viewBox="0 0 140 170"
      role="img"
      aria-label="옥수수 캐릭터"
      sx={{ width: size, height: 'auto', display: 'block', overflow: 'visible', filter: STICKER_FILTER, ...sx }}
    >
      {/* 고무호스 팔다리 */}
      <path d={ `${pose.legs} ${pose.arms}` } fill="none" stroke={ INK } strokeWidth="8" strokeLinecap="round" />
      { pose.shoes.map(({ x, y, angle, flip }) => (
        <g key={ flip } transform={ `translate(${x} ${y}) rotate(${angle}) scale(${flip} 1)` }>
          <path d="M10 -8 C-8 -12 -22 -3 -20 5 C-18 12 8 11 13 5 C17 0 16 -6 10 -8 Z" fill="#C8321F" stroke={ INK } strokeWidth="3.5" />
          <path d="M-15 0 Q-10 -6 -2 -6" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )) }
      { pose.gloves.map((glove) => (
        <CartoonGlove key={ glove.angle } { ...glove } />
      )) }

      {/* 새싹 머리카락 */}
      <path d="M69 16 C63 3 77 -1 82 6 C85 11 78 13 76 9 M68 16 C61 7 53 7 50 13" fill="none" stroke={ INK } strokeWidth="3.5" strokeLinecap="round" />

      {/* 옥수수 몸통 */}
      <clipPath id={ clipId }>
        <path d={ COB } />
      </clipPath>
      <path d={ COB } fill="#FFC71F" />
      <g clipPath={ `url(#${clipId})` }>
        { KERNELS.map(({ key, x, y }) => (
          <g key={ key }>
            <rect x={ x - 6.5 } y={ y - 5.5 } width="13" height="11" rx="5" fill="#FFD435" stroke="#E58A0C" strokeWidth="1.8" />
            <ellipse cx={ x - 1.5 } cy={ y - 2 } rx="2.8" ry="1.6" fill="#FFF3B0" />
          </g>
        )) }
        <path d="M92 20 C112 52 112 112 84 138 L120 140 V20 Z" fill="#E87D0A" opacity="0.4" />
        <ellipse cx="70" cy="92" rx="33" ry="25" fill="#FFD12E" opacity="0.85" />
      </g>
      <path d={ COB } fill="none" stroke={ INK } strokeWidth="4" />

      {/* 얼굴 */}
      <path d="M47 46 Q56 38 64 44 M78 44 Q86 38 95 46" fill="none" stroke={ INK } strokeWidth="4" strokeLinecap="round" />
      <CartoonEyes x={ 70 } y={ 66 } />
      <g fill="#FF7A4D" opacity="0.75">
        <ellipse cx="45" cy="90" rx="8" ry="5.5" />
        <ellipse cx="96" cy="90" rx="8" ry="5.5" />
      </g>
      <path d="M52 91 Q70 99 89 91 Q86 115 70 115 Q55 115 52 91 Z" fill="#6A1B12" stroke={ INK } strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M58 109 Q66 100 74 106 Q82 103 82 109 Q76 114 70 113 Q63 113 58 109 Z" fill="#F4665A" />
      <ellipse cx="70" cy="86" rx="6.5" ry="5" fill="#F99A12" stroke={ INK } strokeWidth="2.5" />

      {/* 껍질 잎: 입 아래쪽을 감싼다 */}
      <g stroke={ INK } strokeWidth="4" strokeLinejoin="round">
        <path d="M19 64 C13 102 34 134 70 141 C52 127 42 112 37 96 C33 82 27 70 19 64 Z" fill="#5E9F27" />
        <path d="M121 64 C127 102 106 134 70 141 C88 127 98 112 103 96 C107 82 113 70 121 64 Z" fill="#5E9F27" />
        <path d="M36 108 C48 125 61 126 70 119 C79 126 92 125 104 108 C102 130 88 143 70 143 C52 143 38 130 36 108 Z" fill="#82BE32" />
      </g>
      <path d="M25 80 C28 102 38 118 54 132 M115 80 C112 102 102 118 86 132 M49 125 Q58 136 70 138 M91 125 Q82 136 70 138" fill="none" stroke="#3F7417" strokeWidth="2.5" strokeLinecap="round" />
    </Box>
  );
}
