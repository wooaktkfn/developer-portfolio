export function sitePath(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + path.replace(/^\//, '');
}

export const projectUrl = (id: string) => sitePath('projects/' + id + '/');
export const articleUrl = (id: string) => sitePath('blog/' + id + '/');
export const mediaUrl = (file: string) => sitePath('visuals/' + file);
