import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { markdownSources } from '../../src/lib/markdown-loader';

let directory: string;
beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), 'markdown-sources-'));
});
afterEach(() => rmSync(directory, { recursive: true, force: true }));

function entry(path: string, frontmatter = 'title: Fixture') {
  const file = join(directory, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `---\n${frontmatter}\n---\n`);
}

describe('Markdown source discovery', () => {
  it('keeps nested URLs and explicit slugs, ignoring templates and private folders', async () => {
    entry('2026/Hello World.md');
    entry('moved.md', 'slug: old/location');
    entry('_template.md');
    entry('2026/_notes/ignored.md');
    const sources = await markdownSources('posts', directory);
    expect(sources.map(({ id }) => id)).toEqual(['2026/hello-world', 'old/location']);
  });

  it('reports both filenames when a custom slug collides with a normalized filename', async () => {
    entry('Hello World.md');
    entry('second.md', 'slug: hello-world');
    await expect(markdownSources('images', directory)).rejects.toThrow(
      /Duplicate \/images\/hello-world: .*Hello World\.md and .*second\.md/,
    );
  });

  it('names the source file for invalid front matter', async () => {
    entry('bad.md', 'title: [');
    await expect(markdownSources('posts', directory)).rejects.toThrow(/Invalid front matter in .*bad\.md/);
  });
});
