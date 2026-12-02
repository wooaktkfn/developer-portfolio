import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const root = 'dist';
const base = (process.env.PORTFOLIO_BASE ?? '').replace(/\/$/,'');
const approved = 'src/content';
const directories = ['projects', 'blog'];
const read = (file) => readFileSync(file, 'utf8');

test('required static pages and feeds exist', () => {
  for (const path of ['index.html', 'projects/index.html', 'blog/index.html', 'about/index.html', '404.html', 'rss.xml', 'sitemap-index.xml']) {
    assert.ok(existsSync(root + '/' + path), path);
  }
});

test('publication routes are backed by approved source files', () => {
  for (const name of directories) {
    const source = readdirSync(approved + '/' + name).filter((file) => file.endsWith('.md')).map((file) => file.slice(0, -3));
    const generated = readdirSync(root + '/' + name, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
    assert.deepEqual(generated.sort(), source.sort(), name);
  }
  assert.doesNotMatch(read(root + '/index.html'), /data-local-review|noindex/);
});

test('generated internal links and anchors resolve', () => {
  const files = readdirSync(root, { recursive: true }).filter((path) => path.endsWith('.html'));
  for (const path of files) {
    const page = read(root + '/' + path);
    for (const match of page.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*|#[^"]+)"/g)) {
      const [url, fragment] = match[1].split('#');
      if (url && base) assert.ok(url.startsWith(base + '/'), url);
      const resource = url ? root + url.slice(base.length) + (url.endsWith('/') ? 'index.html' : '') : root + '/' + path;
      assert.ok(existsSync(resource), path + ' → ' + match[1]);
      if (fragment) assert.ok(read(resource).includes('id="' + decodeURIComponent(fragment) + '"'), path + ' → ' + match[1]);
    }
  }
});
