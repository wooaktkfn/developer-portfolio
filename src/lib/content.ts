import { lstatSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { loadReview, type ReviewEntry } from './review';

type Section = 'projects' | 'blog';
export type Entry<C extends Section> = CollectionEntry<C> | ReviewEntry<C>;

export const isReview = import.meta.env.DEV && process.env.PORTFOLIO_REVIEW === '1';
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function getApproved<C extends Section>(section: C) {
  const entries = await getCollection(section);
  for (const entry of entries) {
    if (!slug.test(entry.id)) throw new Error('파일명은 소문자 kebab-case: ' + entry.id);
    if (entry.data.publication !== 'approved') throw new Error('공개 미승인 콘텐츠: ' + entry.id);
  }
  return entries;
}

async function withReview<C extends Section>(section: C, entries: CollectionEntry<C>[]): Promise<Entry<C>[]> {
  if (!isReview) return entries;
  const published = new Set(entries.map(({ id }) => id));
  return [...entries, ...(await loadReview(section)).filter(({ id }) => !published.has(id))];
}

const approvedProjects = await getApproved('projects');
for (const { id, data, body } of approvedProjects) {
  if (data.type === '실무 프로젝트' &&
      (data.media || data.visual || data.source || /!\[|<[^>]+>/.test(body ?? ''))) {
    throw new Error(id + '의 회사 자료에 외부 공개 금지 리소스가 있습니다');
  }
  const directory = resolve('public/visuals');
  const files = [...(data.media ?? []).map(({file}) => file), ...(data.visual ? [data.visual + '.svg'] : [])];
  for (const file of files) {
    const path = resolve(directory, file);
    const stat = lstatSync(path, { throwIfNoEntry: false });
    if (!stat?.isFile() || realpathSync(path) !== path) throw new Error(id + '의 승인 이미지 없음: ' + file);
  }
}
export const approvedArticles = await getApproved('blog');
export const projects = (await withReview('projects', approvedProjects)).sort((a, b) =>
  (a.data.featured ?? Infinity) - (b.data.featured ?? Infinity) || a.id.localeCompare(b.id));
export const articles = (await withReview('blog', approvedArticles)).sort((a, b) =>
  b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));

function validateRelationships(projectEntries: Entry<'projects'>[], articleEntries: Entry<'blog'>[], published = false) {
  const projectIds = new Map(projectEntries.map(({ id, data }) => [id, data.type]));
  const articleIds = new Set(articleEntries.map(({ id }) => id));
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
  for (const article of articleEntries) {
    const { project, related, date, updated } = article.data;
    if (published && project && projectIds.get(project) === '실무 프로젝트') throw new Error(article.id + '의 회사 프로젝트 연결은 허용되지 않습니다');
    if (project && !projectIds.has(project)) throw new Error(article.id + '의 프로젝트 없음: ' + project);
    if (date > today || (updated && (updated < date || updated > today))) throw new Error(article.id + '의 작성일 또는 수정일 오류');
    for (const id of related) {
      if (!articleIds.has(id) || id === article.id) throw new Error(article.id + '의 연관 글 오류: ' + id);
    }
  }
}
validateRelationships(approvedProjects, approvedArticles, true);
if (isReview) validateRelationships(projects, articles);

export const displayDate = (date: string) => date.replaceAll('-', '.');

export { projectUrl, articleUrl } from './paths';
