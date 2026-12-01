import { useCallback, useState } from 'react';

const STORAGE_KEY = 'portfolio-kernels';

function loadKernels() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveKernels(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /** 저장이 막힌 환경에서는 화면 상태로만 유지 */
  }
}

/** 방문자가 주운 깡냉이(프로젝트 id) 목록. 브라우저에 저장된다. */
export default function useKernels() {
  const [kernelIds, setKernelIds] = useState(loadKernels);

  const collectKernel = useCallback((projectId) => {
    setKernelIds((ids) => {
      if (ids.includes(projectId)) return ids;
      const next = [...ids, projectId];
      saveKernels(next);
      return next;
    });
  }, []);

  const resetKernels = useCallback(() => {
    saveKernels([]);
    setKernelIds([]);
  }, []);

  return { kernelIds, collectKernel, resetKernels };
}
