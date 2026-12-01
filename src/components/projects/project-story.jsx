import { Box } from '@mui/material';
import ProjectImage from './project-image';

const SECTIONS = [
  { key: 'planning_intent', title: '기획 의도' },
  { key: 'design_process', title: '디자인 과정' },
  { key: 'result_note', title: '완성도 · 결과' },
];

/**
 * 상세페이지의 기획 의도 · 디자인 과정 · 결과와 추가 이미지
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 *
 * Example usage:
 * <ProjectStory project={ project } />
 */
export default function ProjectStory({ project }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      { SECTIONS.map(({ key, title }) => (
        <Box component="section" key={ key }>
          <Box component="h2" sx={{ m: 0, mb: 1, fontSize: { xs: '1.1rem', md: '1.4rem' } }}>
            { title }
          </Box>
          <Box
            sx={{
              lineHeight: 1.6,
              whiteSpace: 'pre-line',
              color: project[key] ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
            }}
          >
            { project[key] || '기록을 정리하고 있어요.' }
          </Box>
        </Box>
      )) }
      { project.gallery_urls?.map((path, index) => (
        <ProjectImage key={ path } path={ path } alt={ `${project.title} 상세 이미지 ${index + 1}` } />
      )) }
    </Box>
  );
}
