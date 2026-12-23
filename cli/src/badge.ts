// Shields-style flat SVG badge, no dependencies.
import type { State } from './status.ts';

const STYLES: Record<State, { text: string; color: string }> = {
  verified: { text: 'verified', color: '#2e7d32' },
  unvetted: { text: 'verified (unvetted)', color: '#9e7700' },
  mismatch: { text: 'source mismatch', color: '#c62828' },
  unverified: { text: 'unverified', color: '#616161' },
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// Rough width estimate for 11px Verdana, good enough for a badge.
const width = (s: string) => Math.round(s.length * 6.6 + 12);

export function badgeSvg(state: State, label = 'provenance'): string {
  const { text, color } = STYLES[state];
  const lw = width(label);
  const rw = width(text);
  const w = lw + rw;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="20" role="img" aria-label="${esc(label)}: ${esc(text)}">
<title>${esc(label)}: ${esc(text)}</title>
<linearGradient id="s" x2="0" y2="100%"><stop offset="0" stop-color="#bbb" stop-opacity=".1"/><stop offset="1" stop-opacity=".1"/></linearGradient>
<clipPath id="r"><rect width="${w}" height="20" rx="3" fill="#fff"/></clipPath>
<g clip-path="url(#r)"><rect width="${lw}" height="20" fill="#555"/><rect x="${lw}" width="${rw}" height="20" fill="${color}"/><rect width="${w}" height="20" fill="url(#s)"/></g>
<g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">
<text x="${lw / 2}" y="14">${esc(label)}</text><text x="${lw + rw / 2}" y="14">${esc(text)}</text></g>
</svg>`;
}
