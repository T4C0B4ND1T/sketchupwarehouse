#!/usr/bin/env node
// Adds a cover photo to every post that doesn't have one yet.
//
// For each post in src/content/posts/ without `cover` or a cover scene, it
// searches Pexels (free stock photos, commercial use allowed) with the post's
// `imageQuery`, skipping stock clichés. It picks a landscape photo no
// other post uses, saves a 1600px JPEG to src/content/posts/images/, and
// writes `cover` (image, alt text, photographer credit) into the front matter.
//
// Usage:  PEXELS_API_KEY=... node scripts/add-images.mjs [--dry-run]
// Without PEXELS_API_KEY it prints a notice and exits 0, so publishing an
// article never fails just because images aren't set up.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS_DIR = path.join(root, 'src/content/posts');
const IMAGES_DIR = path.join(POSTS_DIR, 'images');
const API = process.env.PEXELS_API_BASE || 'https://api.pexels.com/v1';
const KEY = process.env.PEXELS_API_KEY;
const dryRun = process.argv.includes('--dry-run');

// Stock clichés that made every cover look the same. A photo whose
// description mentions one is skipped unless the search asked for it.
const CLICHES = ['hard hat', 'helmet', 'safety gear', 'blueprint', 'floor plan', 'construction worker', 'engineer',
  // Off-topic brands and situations that came up for software searches.
  'chatgpt', 'unemploy', 'fired', 'layoff', 'jobless'];
// Pexels ranks loosely, so a specific search can still return a generic desk
// shot. Require the photo's description to share at least two words with the
// search (compared on their first 5 letters, so "rendered" matches "render").
const STOP = new Set(['with', 'from', 'into', 'onto', 'over', 'that', 'this', 'their', 'person', 'people', 'using']);
const words = (s) => new Set((s.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !STOP.has(w)).map((w) => w.slice(0, 5)));
const relevant = (photo, query) => {
  const alt = words(photo.alt || '');
  return [...words(query)].filter((w) => alt.has(w)).length >= 2;
};
const cliche = (photo, query) => {
  const alt = (photo.alt || '').toLowerCase();
  return CLICHES.some((c) => alt.includes(c) && !query.toLowerCase().includes(c));
};

function readPost(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`No front matter in ${path.basename(file)}`);
  return { data: YAML.parse(m[1]), body: m[2] };
}

function writePost(file, data, body) {
  fs.writeFileSync(file, `---\n${YAML.stringify(data, { lineWidth: 0 }).trim()}\n---\n${body}`);
}

async function search(query) {
  const url = `${API}/search?${new URLSearchParams({ query, orientation: 'landscape', per_page: '30' })}`;
  const res = await fetch(url, { headers: { Authorization: KEY } });
  if (!res.ok) throw new Error(`Pexels search failed (${res.status}) for "${query}"`);
  return (await res.json()).photos ?? [];
}

async function download(photo, dest) {
  const src = new URL(photo.src.original);
  src.search = new URLSearchParams({ auto: 'compress', cs: 'tinysrgb', w: '1600', fm: 'jpg' }).toString();
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Image download failed (${res.status})`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

async function main() {
  if (!KEY) {
    console.error('[images] PEXELS_API_KEY not set; skipping cover photos.');
    return;
  }
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md')).map((f) => path.join(POSTS_DIR, f));
  const posts = files.map((file) => ({ file, slug: path.basename(file, '.md'), ...readPost(file) }));
  const used = new Set(posts.map((p) => p.data.cover?.pexelsId).filter(Boolean));
  fs.mkdirSync(IMAGES_DIR, { recursive: true });

  let added = 0;
  const hasScene = (slug) => fs.existsSync(path.join(POSTS_DIR, 'scenes', `${slug}.json`));
  for (const post of posts.filter((p) => !p.data.cover && !hasScene(p.slug))) {
    // No category fallback: a vague search is what produced generic covers.
    const query = post.data.imageQuery;
    if (!query) {
      console.error(`[images] ${post.slug}: no imageQuery or cover scene; skipping`);
      continue;
    }
    const photos = await search(query);
    // Wide photos that no other post uses and that aren't stock clichés.
    const photo = photos.find((ph) => !used.has(ph.id) && ph.width >= 1600 && ph.width / ph.height >= 1.3 && !cliche(ph, query) && relevant(ph, query));
    if (!photo) {
      console.error(`[images] no unused, relevant photo for "${query}" (${post.slug}); skipping. Try a different imageQuery or add a cover scene.`);
      continue;
    }
    used.add(photo.id);
    const rel = `./images/${post.slug}.jpg`;
    const cover = {
      src: rel,
      alt: (photo.alt || query).trim(),
      credit: photo.photographer,
      creditUrl: photo.url,
      pexelsId: photo.id,
      kind: 'photo',
    };
    console.error(`[images] ${post.slug}: "${query}" → ${photo.url} (${photo.photographer})`);
    if (dryRun) continue;
    await download(photo, path.join(IMAGES_DIR, `${post.slug}.jpg`));
    writePost(post.file, { ...post.data, cover }, post.body);
    added++;
  }
  console.error(`[images] ${added} cover photo(s) added`);
}

main().catch((err) => {
  console.error('[images] error:', err.message);
  process.exit(1);
});
