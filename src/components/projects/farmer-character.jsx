import { Box } from '@mui/material';
import CartoonEyes from './cartoon-eyes';
import CartoonGlove from './cartoon-glove';
import { INK, SKIN, STICKER_FILTER } from '../../utils/cartoon-style';

const PANTS = '#4E9A2A';

/** 서 있을 때와 달릴 때의 팔다리 */
const POSES = {
  standing: {
    legs: 'M62 134 L58 160 M88 134 L92 160',
    boots: [{ x: 51, y: 167, angle: 0, flip: 1 }, { x: 99, y: 167, angle: 0, flip: -1 }],
    arms: 'M52 100 Q28 102 27 122 M98 100 Q130 96 128 72',
    gloves: [{ x: 26, y: 131, angle: 180 }, { x: 127, y: 60, angle: 10 }],
  },
  running: {
    legs: 'M62 132 Q44 140 36 158 M88 134 Q106 164 128 154',
    boots: [{ x: 31, y: 165, angle: -20, flip: 1 }, { x: 134, y: 149, angle: -42, flip: -1 }],
    arms: 'M54 100 Q30 104 24 82 M98 100 Q124 94 130 108',
    gloves: [{ x: 22, y: 71, angle: -20 }, { x: 132, y: 117, angle: 165 }],
  },
};

/**
 * 농장 주인: 레트로 만화풍 농부 (SVG 직접 제작). 기본은 달리는 자세
 *
 * Props:
 * @param {object} sx - 추가 스타일 [Optional]
 * @param {boolean} isStanding - 서서 인사하는 자세 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <FarmerCharacter sx={{ width: 120 }} />
 */
export default function FarmerCharacter({ sx, isStanding = false }) {
  const pose = isStanding ? POSES.standing : POSES.running;

  return (
    <Box
      component="svg"
      viewBox="0 0 150 180"
      role="img"
      aria-label={ isStanding ? '농장 주인' : '옥수수를 쫓아가는 농장 주인' }
      sx={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible', filter: STICKER_FILTER, ...sx }}
    >
      {/* 바지 다리 */}
      <path d={ pose.legs } fill="none" stroke={ INK } strokeWidth="22" strokeLinecap="round" />
      <path d={ pose.legs } fill="none" stroke={ PANTS } strokeWidth="15" strokeLinecap="round" />
      { pose.boots.map(({ x, y, angle, flip }) => (
        <g key={ flip } transform={ `translate(${x} ${y}) rotate(${angle}) scale(${flip} 1)` }>
          <path d="M11 -10 C-9 -13 -23 -3 -21 6 C-19 13 9 12 15 6 C19 1 18 -8 11 -10 Z" fill="#F2A516" stroke={ INK } strokeWidth="3.5" />
          <path d="M-20 6 C-8 10 6 10 15 5" fill="none" stroke={ INK } strokeWidth="3" />
        </g>
      )) }

      {/* 소매 */}
      <path d={ pose.arms } fill="none" stroke={ INK } strokeWidth="17" strokeLinecap="round" />
      <path d={ pose.arms } fill="none" stroke="#FFC93C" strokeWidth="10" strokeLinecap="round" />
      <path d={ pose.arms } fill="none" stroke="#E4572E" strokeWidth="10" strokeDasharray="3 9" />
      { pose.gloves.map((glove) => (
        <CartoonGlove key={ glove.angle } { ...glove } />
      )) }

      {/* 체크 셔츠와 멜빵바지 */}
      <g stroke={ INK } strokeWidth="4" strokeLinejoin="round">
        <path d="M50 94 Q75 82 100 94 L98 128 H52 Z" fill="#FFC93C" />
        <path d="M62 91 V127 M88 91 V127 M52 106 H99" fill="none" stroke="#E4572E" strokeWidth="3" />
        <path d="M59 92 L63 108 H87 L91 92 L97 96 L96 108 Q106 136 88 142 Q81 144 75 134 Q69 144 62 142 Q44 136 54 108 L53 96 Z" fill={ PANTS } />
        <path d="M65 118 H85 L82 130 H68 Z" fill="#3F8220" strokeWidth="3" />
        <circle cx="64" cy="107" r="3.5" fill="#FFD84D" strokeWidth="2.5" />
        <circle cx="86" cy="107" r="3.5" fill="#FFD84D" strokeWidth="2.5" />
        {/* 빨간 목수건 */}
        <path d="M58 90 Q75 98 92 90 L78 108 L73 101 Z" fill="#D7301F" strokeWidth="3.5" />

        {/* 머리 */}
        <circle cx="44" cy="62" r="8" fill={ SKIN } />
        <circle cx="106" cy="62" r="8" fill={ SKIN } />
        <ellipse cx="75" cy="60" rx="31" ry="32" fill={ SKIN } />
        <path d="M45 52 C42 40 52 32 62 34 L106 40 C112 52 110 66 103 72 C102 60 98 54 90 52 C92 46 86 44 82 46 C70 54 54 54 45 52 Z" fill={ INK } />
      </g>

      {/* 얼굴 */}
      <CartoonEyes x={ 71 } y={ 63 } scale={ 0.62 } />
      <g fill="#FF7A4D" opacity="0.75">
        <ellipse cx="53" cy="76" rx="6" ry="4" />
        <ellipse cx="94" cy="76" rx="6" ry="4" />
      </g>
      <path d="M60 78 Q73 83 86 78 Q83 92 73 92 Q63 92 60 78 Z" fill="#6A1B12" stroke={ INK } strokeWidth="3" strokeLinejoin="round" />
      <path d="M66 88 Q73 83 80 88 Q73 92 66 88 Z" fill="#F4665A" />
      <ellipse cx="71" cy="74" rx="5" ry="4" fill="#F9A873" stroke={ INK } strokeWidth="2.5" />

      {/* 밀짚모자 */}
      <g stroke={ INK } strokeWidth="4" strokeLinejoin="round" transform="rotate(-7 75 34)">
        <ellipse cx="75" cy="37" rx="49" ry="11" fill="#F7C548" />
        <path d="M49 35 C47 8 61 4 75 5 C90 4 104 9 101 35 Q75 45 49 35 Z" fill="#F7C548" />
        <path d="M49 27 Q75 37 101 27 L101 35 Q75 45 49 35 Z" fill="#D7301F" strokeWidth="3" />
        <path d="M60 11 L63 22 M75 9 V22 M90 11 L87 22" fill="none" stroke="#D99B1C" strokeWidth="2.5" />
      </g>
    </Box>
  );
}
