import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const srcDir = path.join(rootDir, 'src', 'assets', 'images');

const copyImages = (targetDir) => {
  if (fs.existsSync(srcDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    fs.cpSync(srcDir, targetDir, { recursive: true });
  }
};

try {
  // 1. Copy images to public directories before Vite build
  copyImages(path.join(rootDir, 'public', 'assets', 'images'));
  copyImages(path.join(rootDir, 'public', 'src', 'assets', 'images'));

  // 2. Run Vite build (creates dist/ directory)
  console.log('[Build] Building frontend client with Vite...');
  execSync('npx vite build', { stdio: 'inherit', cwd: rootDir });

  // 3. Copy images to dist directories
  copyImages(path.join(rootDir, 'dist', 'assets', 'images'));
  copyImages(path.join(rootDir, 'dist', 'src', 'assets', 'images'));

  // 4. Bundle server.ts with esbuild for production server
  console.log('[Build] Bundling server.ts with esbuild...');
  execSync(
    'npx esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs',
    { stdio: 'inherit', cwd: rootDir }
  );

  console.log('[Build] Build succeeded seamlessly across Windows, Mac, and Linux!');
} catch (error) {
  console.error('[Build Error]', error);
  process.exit(1);
}
