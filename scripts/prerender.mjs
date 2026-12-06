import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexPath = path.join(distDir, 'index.html');

async function prerender() {
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Client build missing at ${indexPath}. Run "vite build" first.`);
  }

  // Build SSR bundle using the same Vite config so asset hashes match client build
  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: path.join(rootDir, 'src/entry-server.tsx'),
      outDir: ssrDir,
      emptyOutDir: true,
      ssrEmitAssets: false,
    },
  });

  const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);
  const appHtml = render();

  const template = fs.readFileSync(indexPath, 'utf-8');
  if (!template.includes('<!--app-html-->')) {
    throw new Error('Could not find <!--app-html--> placeholder in dist/index.html');
  }

  const finalHtml = template.replace('<!--app-html-->', appHtml);

  // Sanity check: ensure any /assets/* paths in prerendered HTML exist in dist/assets
  const assetMatches = [...appHtml.matchAll(/\/assets\/[^"'\s)]+/g)].map((m) => m[0]);
  for (const assetUrl of new Set(assetMatches)) {
    const assetDiskPath = path.join(distDir, assetUrl.replace(/^\//, ''));
    if (!fs.existsSync(assetDiskPath)) {
      throw new Error(`Prerendered asset mismatch: ${assetUrl} not found at ${assetDiskPath}`);
    }
  }

  fs.writeFileSync(indexPath, finalHtml, 'utf-8');
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(`Prerendered dist/index.html (${Buffer.byteLength(finalHtml, 'utf-8')} bytes)`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
