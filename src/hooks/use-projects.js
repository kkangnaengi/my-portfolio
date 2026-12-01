import { useCallback, useEffect, useState } from 'react';
import { fetchProjects } from '../utils/projects-api';

const INITIAL_STATE = { projects: [], isLoading: true, errorMessage: '' };

/** 프로젝트 목록과 로딩/오류 상태를 제공한다. */
export default function useProjects() {
  const [state, setState] = useState(INITIAL_STATE);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;

    fetchProjects()
      .then((projects) => {
        if (isActive) setState({ projects, isLoading: false, errorMessage: '' });
      })
      .catch((error) => {
        if (isActive) setState({ projects: [], isLoading: false, errorMessage: error.message });
      });

    return () => {
      isActive = false;
    };
  }, [attempt]);

  const reload = useCallback(() => {
    setState(INITIAL_STATE);
    setAttempt((count) => count + 1);
  }, []);

  return { ...state, reload };
}
