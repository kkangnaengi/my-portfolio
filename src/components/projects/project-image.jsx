import { useState } from 'react';
import { Box, Skeleton } from '@mui/material';
import KkangnaengiCharacter from './kkangnaengi-character';
import { toImageUrl } from '../../utils/projects-api';

/**
 * 4:3 비율의 프로젝트 이미지. 불러오는 동안 뼈대 화면, 실패하면 깡냉이를 보여준다.
 *
 * Props:
 * @param {string} path - 이미지 경로 [Optional]
 * @param {string} alt - 대체 텍스트 [Required]
 * @param {boolean} isEager - 즉시 불러오기 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectImage path="thumbnails/a.png" alt="프로젝트 화면" />
 */
export default function ProjectImage({ path, alt, isEager = false }) {
  const [status, setStatus] = useState('loading');
  const src = toImageUrl(path);
  const isFailed = !src || status === 'failed';

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: '4 / 3',
        overflow: 'hidden',
        bgcolor: 'var(--color-secondary)',
      }}
    >
      { isFailed ? (
        <Box sx={{ height: '100%', display: 'grid', placeItems: 'center' }}>
          <KkangnaengiCharacter size={ 110 } />
        </Box>
      ) : (
        <>
          { status === 'loading' && (
            <Skeleton variant="rectangular" sx={{ position: 'absolute', inset: 0, height: '100%' }} />
          ) }
          <Box
            component="img"
            className="project-image__photo"
            src={ src }
            alt={ alt }
            width={ 600 }
            height={ 450 }
            loading={ isEager ? 'eager' : 'lazy' }
            decoding="async"
            onLoad={ () => setStatus('loaded') }
            onError={ () => setStatus('failed') }
            sx={{
              position: 'relative',
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: status === 'loaded' ? 1 : 0,
              transition: 'opacity 0.3s, transform 0.4s',
            }}
          />
        </>
      ) }
    </Box>
  );
}
