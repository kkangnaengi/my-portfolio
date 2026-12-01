import { INK } from '../../utils/cartoon-style';

/**
 * 레트로 만화의 파이컷 눈 한 쌍 (SVG 그룹)
 *
 * Props:
 * @param {number} x - 두 눈의 가운데 가로 위치 [Required]
 * @param {number} y - 눈의 세로 위치 [Required]
 * @param {number} scale - 크기 비율 [Optional, 기본값: 1]
 *
 * Example usage:
 * <CartoonEyes x={ 70 } y={ 66 } />
 */
export default function CartoonEyes({ x, y, scale = 1 }) {
  return (
    <g transform={ `translate(${x} ${y}) scale(${scale})` }>
      { [-12.5, 12.5].map((offset) => (
        <g key={ offset } transform={ `translate(${offset} 0)` }>
          <ellipse rx="12.5" ry="17" fill="#FFFFFF" stroke={ INK } strokeWidth="3.5" />
          <ellipse cx={ offset < 0 ? 2.5 : -1.5 } cy="3" rx="7" ry="11" fill={ INK } />
          {/* 파이 조각 모양의 반짝임 */}
          <path d={ offset < 0 ? 'M2.5 2 L10 -6 L11 3 Z' : 'M-1.5 2 L6 -6 L7 3 Z' } fill="#FFFFFF" />
        </g>
      )) }
    </g>
  );
}
