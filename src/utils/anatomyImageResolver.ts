/**
 * Resolves anatomical medical image URLs to reliable static paths.
 * All medical photos are located in public/assets/images/.
 * Pure string-based resolver: ZERO top-level module imports to avoid
 * breaking module evaluation or causing blank white screens on mobile/PWA.
 */
export function resolveAnatomyImageUrl(rawUrl?: string): string {
  if (!rawUrl) return '';
  const filename = rawUrl.split('/').pop() || '';
  if (!filename) return rawUrl;
  return `/assets/images/${filename}`;
}

/**
 * Returns candidate static URLs to ensure 100% reliable loading across web, mobile, tablet & PWA.
 */
export function getAnatomyCandidateUrls(rawUrl?: string): string[] {
  if (!rawUrl) return [];
  const filename = rawUrl.split('/').pop() || '';
  if (!filename) return [rawUrl];

  const list = [
    `/assets/images/${filename}`,
    `/src/assets/images/${filename}`,
    rawUrl,
    `./assets/images/${filename}`
  ];
  return Array.from(new Set(list));
}
