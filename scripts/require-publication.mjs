import { readdirSync } from 'node:fs';

for (const name of ['projects', 'blog']) {
  const files = readdirSync(new URL('../src/content/' + name + '/', import.meta.url));
  if (!files.some((file) => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(file))) {
    throw new Error('Publication blocked: no approved entries available for ' + name);
  }
}
