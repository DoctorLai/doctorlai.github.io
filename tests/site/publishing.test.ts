import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, expect, it } from 'vitest';

const repo = fileURLToPath(new URL('../../', import.meta.url));
let root: string;

function write(file: string, contents: string) {
  const path = join(root, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
}

function runNode(args: string[]) {
  const env: NodeJS.ProcessEnv = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' };
  // Astro disables its HTTP middleware inside Vitest. Exercise the actual CLI environment.
  delete env.VITEST;
  delete env.NODE_ENV;
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    env,
    encoding: 'utf8',
    timeout: 60000,
  });
  if (result.error) throw result.error;
  return { status: result.status, log: result.stdout + result.stderr };
}

const build = () => runNode([join(repo, 'node_modules/astro/bin/astro.mjs'), 'build']);

function post(metadata: string) {
  return `---\ntitle: Fixture\ndescription: A publishing fixture\ndate: 2026-01-01\n${metadata}\n---\n![Example](./post-only.svg)\n`;
}

function image(draft: boolean) {
  return `---\nslug: square\ntitle: Gallery fixture\nimage: ./gallery-only.svg\nalt: A square\ndate: 2026-01-01\ndraft: ${draft}\n---\n`;
}

beforeAll(() => {
  // Reuse the installed packages via the parent directory, with a separate content store and output.
  mkdirSync(join(repo, '.astro'), { recursive: true });
  root = mkdtempSync(join(repo, '.astro', 'publishing-test-'));
  write('package.json', '{"type":"module","private":true}');
  write('astro.config.mjs', "export default { cacheDir: './cache', vite: { cacheDir: './vite-cache' } };");
  write(
    'src/pages/index.astro',
    `---
import { getCollection, render } from 'astro:content';
const posts = await Promise.all((await getCollection('posts')).map(async post => ({ id: post.id, Content: (await render(post)).Content })));
const images = await getCollection('images');
---
{posts.map(({id,Content}) => <article id={id}><Content /></article>)}
{images.map(image => <a id={image.id} href={image.data.image.src}>{image.data.title}</a>)}`,
  );
  for (const path of ['src/lib', 'src/data', 'src/content.config.ts']) {
    cpSync(join(repo, path), join(root, path), { recursive: true });
  }
  for (const name of ['education', 'cpd', 'certification-retirements', 'projects', 'publications']) {
    write(`src/content/${name}.yaml`, '[]');
  }
  for (const [file, colour] of [
    ['posts/post-only.svg', 'red'],
    ['images/gallery-only.svg', 'blue'],
  ]) {
    write(
      `src/content/${file}`,
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="${colour}"/></svg>`,
    );
  }
});

afterAll(() => {
  if (root) rmSync(root, { recursive: true, force: true });
});

const postPath = 'src/content/posts/example.md';
const imagePath = 'src/content/images/square[1].md';

it('still previews draft entries in the development server', () => {
  write(postPath, post('slug: stable-url\ndraft: true'));
  write(imagePath, image(true));
  const result = runNode([
    '--input-type=module',
    '-e',
    `
    import { dev } from 'astro';
    const server = await dev({ logLevel: 'error', devToolbar: { enabled: false }, server: { host: '127.0.0.1', port: 0 } });
    try {
      const response = await fetch('http://127.0.0.1:' + server.address.port + '/', { headers: { Accept: 'text/html' } });
      if (!response.ok) throw new Error('Preview returned HTTP ' + response.status);
      console.log(await response.text());
    } finally { await server.stop(); }
  `,
  ]);
  expect(result.status, result.log).toBe(0);
  expect(result.log).toContain('id="stable-url"');
  expect(result.log).toContain('id="square"');
}, 60000);

it('removes previously published draft-only assets as well as their entries on a warm build', () => {
  write(postPath, post('slug: stable-url\ndraft: false'));
  write(imagePath, image(false));
  const published = build();
  expect(published.status, published.log).toBe(0);
  const html = () => readFileSync(join(root, 'dist/index.html'), 'utf8');
  const assets = () => readdirSync(join(root, 'dist'), { recursive: true }).map(String);
  expect(html()).toContain('id="stable-url"');
  expect(html()).toContain('id="square"');
  for (const stem of ['post-only', 'gallery-only']) expect(assets().some((file) => file.includes(stem))).toBe(true);

  write(postPath, post('slug: stable-url\ndraft: true'));
  write(imagePath, image(true));
  const hidden = build();
  expect(hidden.status, hidden.log).toBe(0);
  expect(html()).not.toMatch(/stable-url|id="square"/);
  expect(assets().filter((file) => /post-only|gallery-only/.test(file))).toEqual([]);
}, 120000);

it.each([
  ['a mistyped optional key', 'src/content/posts/typo.md', 'draf: true', /draf/],
  [
    'a nested index even with an explicit slug',
    'src/content/posts/topic/index.md',
    'slug: elsewhere',
    /topic[/\\]index\.md.*reserved/s,
  ],
  [
    'a second source for an existing URL',
    'src/content/posts/other.md',
    'slug: stable-url',
    /Duplicate \/posts\/stable-url/,
  ],
])(
  'fails the actual build for %s',
  (_, file, metadata, message) => {
    write('src/content/posts/example.md', post('slug: stable-url'));
    write(file, post(metadata));
    try {
      const result = build();
      expect(result.status, result.log).not.toBe(0);
      expect(result.log).toMatch(message);
    } finally {
      rmSync(join(root, file));
    }
  },
  60000,
);
