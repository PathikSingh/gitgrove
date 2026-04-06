export const TAU = Math.PI * 2;

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function lerp(start: number, end: number, alpha: number) {
  return start + (end - start) * alpha;
}

export function phyllotaxis(index: number, radiusStep = 3.9): [number, number] {
  const angle = index * 2.399963229728653;
  const radius = radiusStep * Math.sqrt(index + 1);
  return [Math.cos(angle) * radius, Math.sin(angle) * radius];
}

export function hashString(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash);
}
