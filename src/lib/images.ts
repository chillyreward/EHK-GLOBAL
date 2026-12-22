import manifest from "./image-manifest.generated.json";

export type ImageName = keyof typeof manifest;

type Entry = { ratio: number; widths: number[]; height: Record<string, number> };

/** Build src, srcSet and intrinsic size for a prepared image. */
export function img(name: ImageName) {
  const e = (manifest as Record<string, Entry>)[name];
  const widths = [...e.widths].sort((a, b) => a - b);
  const largest = widths[widths.length - 1];
  const mid = widths[Math.min(1, widths.length - 1)];
  return {
    src: `/images/${name}-${mid}.webp`,
    srcSet: widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", "),
    width: largest,
    height: e.height[String(largest)],
    ratio: e.ratio,
  };
}
