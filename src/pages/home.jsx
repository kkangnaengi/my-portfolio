import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Chip } from '@mui/material';
import Grid from '@mui/material/Grid';
import PageContainer from '../components/ui/page-container';
import SectionCard from '../components/ui/section-card';
import FarmHero from '../components/projects/farm-hero';

const SKILLS = ['React', 'JavaScript', 'MUI', 'Vite', 'Git / GitHub'];
const PROJECTS = ['프로젝트 A', '프로젝트 B', '프로젝트 C'];

/** Home 페이지(농장 대문): 5개 섹션 (Hero / About / Skills / Projects / Contact) */
export default function Home() {
  return (
    <PageContainer>
      {/* 1. Hero */}
      <FarmHero>
        <Button
          component={ RouterLink }
          to="/projects"
          variant="contained"
          sx={{
            bgcolor: '#C2461F',
            color: '#FFFFFF',
            border: '3px solid #4A2E1B',
            '&:hover': { bgcolor: '#A93A18', color: '#FFFFFF' },
          }}
        >
          옥수수 찾으러 가기
        </Button>
      </FarmHero>

      {/* 2. About */}
      <SectionCard id="about" title="🧑‍🌾 About" isTinted>
        간단한 자기소개가 들어갈 자리입니다. 자세한 내용은 About Me 페이지에서 확인할 수 있습니다.
      </SectionCard>

      {/* 3. Skills */}
      <SectionCard id="skills" title="🧰 Skills">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          { SKILLS.map((skill) => (
            <Chip key={ skill } label={ skill } variant="outlined" sx={{ borderColor: 'var(--color-primary)', color: 'inherit' }} />
          )) }
        </Box>
      </SectionCard>

      {/* 4. Projects */}
      <SectionCard id="projects" title="🌽 Projects">
        <Grid container spacing={ 2 }>
          { PROJECTS.map((name) => (
            <Grid key={ name } size={{ xs: 12, md: 4 }}>
              <Box sx={{
                  p: 2,
                  border: '1px solid var(--color-border)',
                  bgcolor: 'var(--color-bg-primary)',
                  borderRadius: 2,
                  textAlign: 'center',
                }}>
                { name }
              </Box>
            </Grid>
          )) }
        </Grid>
      </SectionCard>

      {/* 5. Contact */}
      <SectionCard id="contact" title="📮 Contact" isDark>
        <Box>Email: your-email@example.com</Box>
        <Box>GitHub: github.com/your-id</Box>
      </SectionCard>
    </PageContainer>
  );
}
