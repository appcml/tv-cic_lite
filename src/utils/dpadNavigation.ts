export type Direction = 'up' | 'down' | 'left' | 'right';

export function moveFocusInDirection(direction: Direction): boolean {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>('.tv-focusable')
  ).filter((el) => {
    if (el.hasAttribute('disabled')) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });

  if (candidates.length === 0) return false;

  const active = document.activeElement as HTMLElement | null;
  if (!active || !candidates.includes(active)) {
    candidates[0].focus();
    candidates[0].scrollIntoView({ block: 'nearest', behavior: 'auto' });
    return true;
  }

  const currentRect = active.getBoundingClientRect();
  const cx = currentRect.left + currentRect.width / 2;
  const cy = currentRect.top + currentRect.height / 2;

  let bestEl: HTMLElement | null = null;
  let bestScore = Infinity;

  for (const el of candidates) {
    if (el === active) continue;
    const r = el.getBoundingClientRect();
    const ex = r.left + r.width / 2;
    const ey = r.top + r.height / 2;

    const dx = ex - cx;
    const dy = ey - cy;

    let isValid = false;
    let primaryDist = 0;
    let secondaryDist = 0;

    if (direction === 'right') {
      isValid = dx > 8;
      primaryDist = dx;
      secondaryDist = Math.abs(dy);
    } else if (direction === 'left') {
      isValid = dx < -8;
      primaryDist = -dx;
      secondaryDist = Math.abs(dy);
    } else if (direction === 'down') {
      isValid = dy > 8;
      primaryDist = dy;
      secondaryDist = Math.abs(dx);
    } else if (direction === 'up') {
      isValid = dy < -8;
      primaryDist = -dy;
      secondaryDist = Math.abs(dx);
    }

    if (!isValid) continue;

    // Penalizar fuerte la desviación perpendicular para mantener alineación en grilla de TV
    const score = primaryDist + secondaryDist * 2.6;
    if (score < bestScore) {
      bestScore = score;
      bestEl = el;
    }
  }

  if (bestEl) {
    bestEl.focus();
    bestEl.scrollIntoView({ block: 'nearest', behavior: 'auto' });
    return true;
  }

  return false;
}
