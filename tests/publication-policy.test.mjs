import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const page = (path) => readFileSync('dist/' + path + '/index.html', 'utf8');
const contents = (section) => readdirSync('src/content/' + section)
  .filter((file) => file.endsWith('.md'))
  .map((file) => ({
    id: file.slice(0, -3),
    metadata: readFileSync('src/content/' + section + '/' + file, 'utf8').split(/^---\r?$/m)[1],
  }));

test('company project pages expose role and outcome without project assets or linked articles', () => {
  const work = contents('projects').filter(({ metadata }) => /^type: "실무 프로젝트"$/m.test(metadata));
  assert.ok(work.length);
  for (const { id } of work) {
    const html = page('projects/' + id);
    assert.match(html, /담당 업무/);
    assert.match(html, /확인된 결과/);
    assert.doesNotMatch(html, /<img\b|data-media-kind|연관 기술 글|공개 저장소/);
  }
});

test('independent and project-linked articles render the appropriate context', () => {
  const articles = contents('blog').map(({ id, metadata }) => ({
    id, project: /^project: "([^"]+)"/m.exec(metadata)?.[1],
  }));
  const rss = readFileSync('dist/rss.xml', 'utf8');
  assert.ok(articles.some(({ project }) => !project));
  assert.ok(articles.some(({ project }) => project));
  for (const { id, project } of articles) {
    const html = page('blog/' + id);
    assert.match(rss, new RegExp('/blog/' + id + '/'));
    if (project) {
      assert.match(html, new RegExp('/projects/' + project + '/'));
    } else {
      assert.match(html, /독립 기술 글/);
      assert.doesNotMatch(html, /href="[^"]*\/projects\/[a-z0-9-]+\//);
    }
  }
});

