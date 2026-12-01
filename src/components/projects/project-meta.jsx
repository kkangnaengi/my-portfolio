import { Box } from '@mui/material';

/**
 * 프로젝트 분류 · 제작 연도 · 개인/팀 표시
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 *
 * Example usage:
 * <ProjectMeta project={ project } />
 */
export default function ProjectMeta({ project }) {
  const items = [
    project.category,
    project.made_year,
    project.team_type && `${project.team_type} 작업`,
  ].filter(Boolean);

  return (
    <Box sx={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', letterSpacing: 0.5 }}>
      { items.join('  ·  ') }
    </Box>
  );
}
