import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Grid, useMediaQuery } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import PageContainer from '../components/ui/page-container';
import DesignerCard from '../components/projects/designer-card';
import FarmField from '../components/projects/farm-field';
import FarmHero from '../components/projects/farm-hero';
import KernelBoard from '../components/projects/kernel-board';
import ProjectCard from '../components/projects/project-card';
import StatusView from '../components/projects/status-view';
import useKernels from '../hooks/use-kernels';
import useProjects from '../hooks/use-projects';

/** 카드가 하나씩 나타나는 등장 효과 */
const appear = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const OPENING_DELAY = 900;

function getAppearSx(index) {
  return {
    animation: `${appear} 0.5s ease-out ${index * 0.15}s backwards`,
    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  };
}

/** Projects 페이지(깡냉이 농장): 상단 대표 프로젝트 + 하단 그리드 */
export default function Projects() {
  const navigate = useNavigate();
  const isTouch = useMediaQuery('(hover: none)');
  const { projects, isLoading, errorMessage, reload } = useProjects();
  const { kernelIds, resetKernels } = useKernels();
  const [revealedId, setRevealedId] = useState(null);
  const [openingId, setOpeningId] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const openProject = (id) => {
    if (openingId) return;
    setOpeningId(id);
    timer.current = setTimeout(() => navigate(`/projects/${id}`), OPENING_DELAY);
  };

  /** 터치 기기: 첫 탭은 정보 노출, 두 번째 탭은 상세페이지 */
  const handleImageClick = (id) => {
    if (isTouch && revealedId !== id) {
      setRevealedId(id);
      return;
    }
    openProject(id);
  };

  const getCardProps = (project) => ({
    project,
    onOpen: () => openProject(project.id),
    onImageClick: () => handleImageClick(project.id),
    isRevealed: isTouch && revealedId === project.id,
    isOpening: openingId === project.id,
    isCollected: kernelIds.includes(project.id),
  });

  const [featured, ...others] = projects;
  const foundCount = projects.filter(({ id }) => kernelIds.includes(id)).length;

  return (
    <PageContainer maxWidth="lg">
      <FarmHero />

      { isLoading && <StatusView message="옥수수가 도망가고 있어요..." isLoading /> }
      { errorMessage && (
        <StatusView
          message={ `프로젝트를 불러오지 못했어요. (${errorMessage})` }
          actionLabel="다시 시도"
          onAction={ reload }
        />
      ) }
      { !isLoading && !errorMessage && !featured && <StatusView message="아직 공개된 프로젝트가 없어요." /> }

      { featured && (
        <>
          <KernelBoard
            total={ projects.length }
            found={ foundCount }
            onReset={ resetKernels }
          />
          { foundCount === projects.length && <DesignerCard projects={ projects } /> }
          <FarmField>
            <Box sx={ getAppearSx(0) }>
              <ProjectCard { ...getCardProps(featured) } isFeatured />
            </Box>
            <Grid container spacing={ 3 }>
              { others.map((project, index) => (
                <Grid key={ project.id } size={{ xs: 12, sm: 6, md: 4 }} sx={ getAppearSx(index + 1) }>
                  <ProjectCard { ...getCardProps(project) } />
                </Grid>
              )) }
            </Grid>
          </FarmField>
        </>
      ) }
    </PageContainer>
  );
}
