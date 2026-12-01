import { INK } from '../../utils/cartoon-style';

/**
 * 레트로 만화의 흰 장갑 손 (SVG 그룹)
 *
 * Props:
 * @param {number} x - 가로 위치 [Required]
 * @param {number} y - 세로 위치 [Required]
 * @param {number} angle - 회전 각도 [Optional, 기본값: 0]
 *
 * Example usage:
 * <CartoonGlove x={ 14 } y={ 116 } angle={ 180 } />
 */
export default function CartoonGlove({ x, y, angle = 0 }) {
  return (
    <g
      transform={ `translate(${x} ${y}) rotate(${angle})` }
      fill="#FFFDF3"
      stroke={ INK }
      strokeWidth="3"
      strokeLinejoin="round"
    >
      {/* 손목 */}
      <path d="M-7 5 L-9 13 H9 L7 5 Z" />
      {/* 손가락과 엄지 */}
      <path d="M-9 6 C-15 2 -14 -8 -8 -8 C-9 -16 0 -17 1 -10 C4 -16 12 -13 9 -6 C15 -5 13 5 7 7 C2 10 -5 10 -9 6 Z" />
      <path d="M-3 -9 L-2 -3 M4 -8 L3 -3" fill="none" strokeWidth="2" />
    </g>
  );
}
