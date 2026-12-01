import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Card, Chip } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import GitHubIcon from '@mui/icons-material/GitHub';
import PersonIcon from '@mui/icons-material/Person';
import FarmerCharacter from './farmer-character';
import { DESIGNER } from '../../utils/designer-info';

/** 카드가 뒤집히며 나타나는 공개 효과 */
const flipIn = keyframes`
  from { opacity: 0; transform: perspective(1000px) rotateY(90deg) scale(0.85); }
  to { opacity: 1; transform: perspective(1000px) rotateY(0) scale(1); }
`;

/**
 * 옥수수를 모두 모으면 만나는 농장 주인(디자이너) 소개 카드
 *
 * Props:
 * @param {object[]} projects - 프로젝트 목록 (사용 기술을 모아 보여줌) [Required]
 *
 * Example usage:
 * <DesignerCard projects={ projects } />
 */
export default function DesignerCard({ projects }) {
  const skills = [...new Set(projects.flatMap((project) => project.tech_stack ?? []))];

  return (
    <Card
      component="section"
      aria-label="농장 주인 소개"
      elevation={ 0 }
      sx={{
        flexShrink: 0,
        width: '100%',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        border: '4px solid #FFC928',
        borderRadius: 4,
        bgcolor: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
        animation: `${flipIn} 0.7s ease-out backwards`,
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    >
      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
          width: { xs: '100%', sm: 220 },
          py: 3,
          bgcolor: '#FFF3C4',
        }}
      >
        <FarmerCharacter isStanding sx={{ width: 150 }} />
      </Box>
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: { xs: 'center', sm: 'flex-start' },
          gap: 1.5,
          p: 3,
          textAlign: { xs: 'center', sm: 'left' },
          wordBreak: 'keep-all',
        }}
      >
        <Box sx={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: 2, color: 'var(--color-accent)' }}>
          🎉 농장 주인을 만났어요!
        </Box>
        <Box>
          <Box component="h2" sx={{ m: 0, fontSize: { xs: '1.6rem', md: '2rem' }, lineHeight: 1.3 }}>
            { DESIGNER.name }
          </Box>
          <Box sx={{ fontSize: '0.85rem', letterSpacing: 3, color: 'var(--color-text-secondary)' }}>
            { DESIGNER.role }
          </Box>
        </Box>
        <Box sx={{ lineHeight: 1.6 }}>{ DESIGNER.intro }</Box>
        <Box
          component="ul"
          aria-label="사용 기술"
          sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: { xs: 'center', sm: 'flex-start' }, gap: 0.75, m: 0, p: 0, listStyle: 'none' }}
        >
          { skills.map((skill) => (
            <Box component="li" key={ skill }>
              <Chip label={ skill } size="small" sx={{ bgcolor: 'var(--color-secondary)' }} />
            </Box>
          )) }
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}>
          <Button component={ RouterLink } to="/about" variant="contained" startIcon={ <PersonIcon /> }>
            About Me
          </Button>
          <Button
            href={ DESIGNER.githubUrl }
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            startIcon={ <GitHubIcon /> }
          >
            GitHub
          </Button>
        </Box>
      </Box>
    </Card>
  );
}
