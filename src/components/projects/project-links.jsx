import { Box, Button } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import SearchIcon from '@mui/icons-material/Search';

/** 누르면 살짝 눌리는 버튼 애니메이션 */
const BUTTON_SX = {
  minHeight: 40,
  transition: 'transform 0.15s, background-color 0.2s',
  '&:hover': { transform: 'translateY(-2px)' },
  '&:active': { transform: 'scale(0.93)' },
};

const EXTERNAL_PROPS = { target: '_blank', rel: 'noopener noreferrer' };

/**
 * Live Demo · GitHub · View Details 버튼 묶음
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {function} onViewDetails - 상세보기 실행 함수. 없으면 상세 버튼을 숨김 [Optional]
 *
 * Example usage:
 * <ProjectLinks project={ project } onViewDetails={ handleOpen } />
 */
export default function ProjectLinks({ project, onViewDetails }) {
  return (
    <Box
      onClick={ (event) => event.stopPropagation() }
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}
    >
      { project.detail_url && (
        <Button
          href={ project.detail_url }
          { ...EXTERNAL_PROPS }
          variant="contained"
          size="small"
          startIcon={ <OpenInNewIcon /> }
          sx={ BUTTON_SX }
        >
          Live Demo
        </Button>
      ) }
      { project.github_url && (
        <Button
          href={ project.github_url }
          { ...EXTERNAL_PROPS }
          variant="outlined"
          size="small"
          startIcon={ <GitHubIcon /> }
          sx={ BUTTON_SX }
        >
          GitHub
        </Button>
      ) }
      { onViewDetails && (
        <Button size="small" startIcon={ <SearchIcon /> } onClick={ onViewDetails } sx={ BUTTON_SX }>
          View Details
        </Button>
      ) }
    </Box>
  );
}
