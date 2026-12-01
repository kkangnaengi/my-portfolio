import { supabase } from './supabase';

/** 게시된 프로젝트 목록을 표시 순서대로 가져온다. */
export async function fetchProjects() {
  if (!supabase) {
    throw new Error('Supabase 연결 정보(.env)가 설정되지 않았어요.');
  }

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/** 상대경로는 배포 기준 경로를 붙여 이미지 주소로 바꾼다. */
export function toImageUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
