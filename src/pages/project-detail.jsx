import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageContainer from '../components/ui/page-container';
import DesignerRevealDialog from '../components/projects/designer-reveal-dialog';
import HiddenKernel from '../components/projects/hidden-kernel';
import KernelBoard from '../components/projects/kernel-board';
import ProjectImage from '../components/projects/project-image';
import ProjectLinks from '../components/projects/project-links';
import ProjectMeta from '../components/projects/project-meta';
import ProjectStamp from '../components/projects/project-stamp';
import ProjectStory from '../components/projects/project-story';
import StatusView from '../components/projects/status-view';
import TechBadges from '../components/projects/tech-badges';
import useKernels from '../hooks/use-kernels';
import useProjects from '../hooks/use-projects';
import useSwipe from '../hooks/use-swipe';

/** 접힌 포스터가 위에서부터 펼쳐지는 전환 효과 */
const unfold = keyframes`
  0% { opacity: 0; transform: perspective(1400px) rotateX(-75deg); clip-path: inset(0 0 85% 0); }
  60% { opacity: 1; transform: perspective(1400px) rotateX(8deg); clip-path: inset(0 0 20% 0); }
  100% { opacity: 1; transform: none; clip-path: inset(0 0 0 0); }
`;

/** 프로젝트 상세 페이지: 이미지 중심의 세로 스크롤 */
export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, isLoading, errorMessage, reload } = useProjects();
  const { kernelIds, collectKernel, resetKernels } = useKernels();
  const [isRevealOpen, setIsRevealOpen] = useState(false);

  const index = projects.findIndex(({ id }) => String(id) === projectId);
  const project = projects[index];
  const count = projects.length;

  /** 이전(-1) / 다음(+1) 프로젝트로 이동 */
  const move = (step) => {
    if (!project || count < 2) return;
    navigate(`/projects/${projects[(index + step + count) % count].id}`);
  };

  const swipeHandlers = useSwipe({ onSwipeLeft: () => move(1), onSwipeRight: () => move(-1) });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  const goList = () => navigate('/projects');

  /** 옥수수를 찾고, 마지막 하나였다면 농장 주인 카드를 공개 */
  const handleCollect = () => {
    collectKernel(project.id);
    const isLast = projects.every(({ id }) => id === project.id || kernelIds.includes(id));
    if (isLast) setIsRevealOpen(true);
  };

  if (isLoading) {
    return (
      <PageContainer>
        <StatusView message="옥수수가 도망가고 있어요..." isLoading />
      </PageContainer>
    );
  }

  if (errorMessage) {
    return (
      <PageContainer>
        <StatusView
          message={ `프로젝트를 불러오지 못했어요. (${errorMessage})` }
          actionLabel="다시 시도"
          onAction={ reload }
        />
      </PageContainer>
    );
  }

  if (!project) {
    return (
      <PageContainer>
        <StatusView message="찾는 프로젝트가 없어요." actionLabel="목록으로" onAction={ goList } />
      </PageContainer>
    );
  }

  /** 프로젝트마다 옥수수가 숨는 위치가 다르다: 0 맨 위, 1 소개 아래, 2 맨 아래 */
  const hideSpot = (index + 2) % 3;
  const hiddenCorn = (
    <HiddenKernel isCollected={ kernelIds.includes(project.id) } onCollect={ handleCollect } />
  );

  return (
    <PageContainer>
      <Button variant="contained" color="secondary" startIcon={ <ArrowBackIcon /> } onClick={ goList } sx={{ alignSelf: 'flex-start' }}>
        목록으로
      </Button>

      <Box
        key={ project.id }
        component="article"
        { ...swipeHandlers }
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          p: { xs: 2, md: 5 },
          border: '1px solid var(--color-border)',
          bgcolor: 'var(--color-bg-secondary)',
          transformOrigin: 'top center',
          animation: `${unfold} 0.8s ease-out backwards`,
          touchAction: 'pan-y pinch-zoom',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        { hideSpot === 0 && hiddenCorn }
        <Box sx={{ position: 'relative' }}>
          <ProjectImage path={ project.thumbnail_url } alt={ `${project.title} 화면` } isEager />
          <ProjectStamp variant={ project.id - 1 } sx={{ position: 'absolute', top: -8, right: -8 }} />
        </Box>
        <Box component="header" sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box component="h1" sx={{ m: 0, fontSize: { xs: '1.5rem', md: '2.2rem' }, lineHeight: 1.3 }}>
            { project.title }
          </Box>
          <ProjectMeta project={ project } />
          <Box sx={{ lineHeight: 1.6 }}>{ project.description }</Box>
          <TechBadges items={ project.tech_stack } />
          <ProjectLinks project={ project } />
        </Box>
        { hideSpot === 1 && hiddenCorn }
        <ProjectStory project={ project } />
        { hideSpot === 2 && hiddenCorn }
        <KernelBoard
          total={ count }
          found={ projects.filter(({ id }) => kernelIds.includes(id)).length }
          onReset={ resetKernels }
        />
      </Box>

      <DesignerRevealDialog
        isOpen={ isRevealOpen }
        onClose={ () => setIsRevealOpen(false) }
        projects={ projects }
      />

      { count > 1 && (
        <Box component="nav" aria-label="다른 프로젝트" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, p: 1, borderRadius: 999, bgcolor: 'var(--color-bg-primary)' }}>
          <Button variant="outlined" startIcon={ <ArrowBackIcon /> } onClick={ () => move(-1) }>
            이전
          </Button>
          <Box sx={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
            { index + 1 } / { count }
          </Box>
          <Button variant="outlined" endIcon={ <ArrowForwardIcon /> } onClick={ () => move(1) }>
            다음
          </Button>
        </Box>
      ) }
    </PageContainer>
  );
}
