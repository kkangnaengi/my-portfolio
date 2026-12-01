import { Box, Card } from '@mui/material';
import FarmChase from './farm-chase';
import KkangnaengiCharacter from './kkangnaengi-character';
import ProjectImage from './project-image';
import ProjectLinks from './project-links';
import ProjectMeta from './project-meta';
import ProjectStamp from './project-stamp';
import TechBadges from './tech-badges';

/** 마우스가 있는 기기에서만 적용되는 호버 효과: 확대 · 그림자 · 이동 */
const HOVER_SX = {
  '@media (hover: hover)': {
    '&:hover': {
      transform: 'translateY(-8px) scale(1.015)',
      boxShadow: '0 18px 36px rgba(0, 0, 0, 0.22)',
    },
    '&:hover .project-image__photo': { transform: 'scale(1.08)' },
    '&:hover .project-card__character': { transform: 'translateY(0) rotate(-6deg)', opacity: 1 },
    '&:hover .project-stamp': { transform: 'scale(1.15) rotate(6deg)' },
  },
};

/**
 * 프로젝트 카드
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {function} onOpen - 상세페이지 열기 [Required]
 * @param {function} onImageClick - 이미지 클릭/탭 처리 [Required]
 * @param {boolean} isFeatured - 상단 대표 카드 여부 [Optional, 기본값: false]
 * @param {boolean} isRevealed - 터치 기기에서 정보가 펼쳐졌는지 여부 [Optional, 기본값: false]
 * @param {boolean} isOpening - 상세페이지로 이동 중인지 여부 [Optional, 기본값: false]
 * @param {boolean} isCollected - 깡냉이를 주운 프로젝트인지 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectCard project={ project } onOpen={ open } onImageClick={ tap } />
 */
export default function ProjectCard({
  project,
  onOpen,
  onImageClick,
  isFeatured = false,
  isRevealed = false,
  isOpening = false,
  isCollected = false,
}) {
  return (
    <Card
      component="article"
      variant="outlined"
      onClick={ onOpen }
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: { xs: 'column', md: isFeatured ? 'row' : 'column' },
        cursor: 'pointer',
        bgcolor: 'var(--color-bg-secondary)',
        borderColor: 'var(--color-border)',
        WebkitTapHighlightColor: 'transparent',
        transition: 'transform 0.25s, box-shadow 0.25s',
        '&:active': { transform: 'scale(0.98)' },
        ...HOVER_SX,
      }}
    >
      <Box
        onClick={ (event) => {
          event.stopPropagation();
          onImageClick();
        } }
        sx={{
          position: 'relative',
          flexShrink: 0,
          alignSelf: { xs: 'stretch', md: isFeatured ? 'center' : 'stretch' },
          width: { xs: '100%', md: isFeatured ? '58%' : '100%' },
          p: 1.5,
        }}
      >
        <Box sx={{ position: 'relative', border: '1px solid var(--color-border)', overflow: 'hidden' }}>
          <ProjectImage path={ project.thumbnail_url } alt={ `${project.title} 화면` } isEager={ isFeatured } />
          <Box
            className="project-card__character"
            sx={{
              position: 'absolute',
              right: 8,
              bottom: -8,
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0) rotate(-6deg)' : 'translateY(100%)',
              transition: 'transform 0.35s cubic-bezier(0.3, 1.5, 0.6, 1), opacity 0.25s',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            <KkangnaengiCharacter size={ isFeatured ? 130 : 90 } />
          </Box>
          { isRevealed && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                p: 2,
                pr: 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 1,
                bgcolor: 'rgba(0, 0, 0, 0.78)',
                color: '#FFFFFF',
                fontSize: '0.9rem',
              }}
            >
              <Box>{ project.description }</Box>
              <Box sx={{ fontSize: '0.75rem', color: '#FFDC5E' }}>한 번 더 탭하면 상세보기 →</Box>
            </Box>
          ) }
        </Box>
        <ProjectStamp variant={ project.id - 1 } sx={{ position: 'absolute', top: 4, right: 4, zIndex: 3 }} />
      </Box>

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 1.5, p: { xs: 2, md: isFeatured ? 4 : 2 } }}>
        <Box sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: 2, color: 'var(--color-accent)' }}>
          { isFeatured ? '대표 밭' : '옥수수밭' } No.{ String(project.id).padStart(2, '0') }
          { isCollected && ' · 🌽 찾음' }
        </Box>
        <Box component="h2" sx={{ m: 0, lineHeight: 1.3, fontSize: { xs: '1.2rem', md: isFeatured ? '1.7rem' : '1.1rem' } }}>
          { project.title }
        </Box>
        <ProjectMeta project={ project } />
        <Box sx={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
          { project.description }
        </Box>
        <TechBadges items={ project.tech_stack } />
        <ProjectLinks project={ project } onViewDetails={ onOpen } />
      </Box>

      { isOpening && (
        <Box
          role="status"
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5,
            bgcolor: 'rgba(0, 0, 0, 0.7)',
            color: '#FFFFFF',
          }}
        >
          <FarmChase isCompact />
          <Box>옥수수가 도망가고 있어요...</Box>
        </Box>
      ) }
    </Card>
  );
}
