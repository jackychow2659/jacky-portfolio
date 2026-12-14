// Jacky's seal (trial, 14 Dec): 周 built on a 64-unit grid, "the seal is the frame" version.
// Three shapes: the open frame of 周 (with its hook), 土, and 口 with its slot cut out (evenodd).
// Concept file: Jacky-Chow-Seal-Concepts.svg. Swap these for the final Figma paths when they're ready.
export const SEAL_PATHS = [
  'M4 4H60V60H44V52H52V12H12V60H4Z',
  'M30 16H34V18H42V22H34V26H44V30H20V26H30V22H22V18H30Z',
  'M22 34H42V48H22ZM28 39H36V43H28Z',
];

/** The same paths scaled by k and moved by (dx, dy), for drawing inside another SVG's coordinates. */
export function sealPaths(k: number, dx: number, dy: number): string[] {
  return SEAL_PATHS.map((d) => d.replace(/([MHVZ])([^MHVZ]*)/g, (_, cmd: string, nums: string) => {
    if (cmd === 'Z') return 'Z';
    const v = nums.trim().split(/\s+/).map(Number);
    const out = cmd === 'M' ? [v[0] * k + dx, v[1] * k + dy] : cmd === 'H' ? [v[0] * k + dx] : [v[0] * k + dy];
    return cmd + out.map((n) => Math.round(n * 10) / 10).join(' ');
  }));
}
