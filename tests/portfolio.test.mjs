import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

test('home counts are derived from the generated approved routes', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  for (const section of ['projects', 'blog']) {
    const count = readdirSync('dist/' + section, { withFileTypes: true }).filter((file) => file.isDirectory()).length;
    assert.match(html, new RegExp('data-catalog-count="' + section + '">' + count + '<'));
  }
  assert.doesNotMatch(html, /data-role-pending|data-local-review/);
});
