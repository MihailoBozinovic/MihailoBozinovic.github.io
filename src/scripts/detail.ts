import gsap from 'gsap';

/**
 * Project detail that opens out of the clicked tile: the big picture starts
 * exactly where the tile is (position, size, rotation) and grows into place,
 * and goes back the same way on close.
 */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Keep animations on the clock: if the tab was in the background while the page
// opened, the opening should already be finished when the visitor looks at it.
gsap.ticker.lagSmoothing(0);
const root = document.querySelector<HTMLElement>('.detail');
const bg = root?.querySelector<HTMLElement>('.detail__bg') ?? null;
const closeBtn = root?.querySelector<HTMLButtonElement>('[data-detail-close]') ?? null;

interface Open {
  shot: HTMLElement;
  item: HTMLElement;
  media: HTMLElement;
  rotation: number;
  trigger: HTMLElement | null;
}

let current: Open | null = null;
let busy = false;

/** Where a tile really is on screen, even when its parent is rotated. */
function place(shot: HTMLElement, rotation: number) {
  const b = shot.getBoundingClientRect();
  const r = (Math.abs(rotation) * Math.PI) / 180;
  const ratio = shot.offsetHeight / shot.offsetWidth || 0.625;
  const w = b.width / (Math.cos(r) + ratio * Math.sin(r));
  return { cx: b.left + b.width / 2, cy: b.top + b.height / 2, w };
}

function offsetFrom(shot: HTMLElement, media: HTMLElement, rotation: number) {
  gsap.set(media, { x: 0, y: 0, scale: 1, rotation: 0 });
  const from = place(shot, rotation);
  const to = media.getBoundingClientRect();
  return {
    x: from.cx - (to.left + to.width / 2),
    y: from.cy - (to.top + to.height / 2),
    scale: from.w / to.width,
    rotation,
  };
}

export function openDetail(shot: HTMLElement, id: string, rotation = 0) {
  if (!root || !bg || current || busy) return;
  const item = root.querySelector<HTMLElement>(`[data-detail="${id}"]`);
  const media = item?.querySelector<HTMLElement>('.detail__media');
  if (!item || !media) return;

  busy = true;
  current = { shot, item, media, rotation, trigger: document.activeElement as HTMLElement | null };
  document.dispatchEvent(new CustomEvent('detail:open'));

  item.classList.add('is-current');
  root.classList.add('is-open');
  root.setAttribute('aria-hidden', 'false');
  document.documentElement.classList.add('is-locked');

  const text = item.querySelectorAll<HTMLElement>('.detail__text > *');
  const d = reduce ? 0 : 1;

  gsap.set(media, offsetFrom(shot, media, rotation));
  shot.style.visibility = 'hidden';

  gsap
    .timeline({
      onComplete: () => {
        busy = false;
        closeBtn?.focus({ preventScroll: true });
        media.querySelector('video')?.play().catch(() => {});
      },
    })
    .to(bg, { opacity: 1, duration: 0.45 * d, ease: 'power2.out' }, 0)
    .to(media, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.85 * d, ease: 'expo.out' }, 0)
    .fromTo(
      text,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 * d, ease: 'power3.out', stagger: 0.06 * d },
      0.25 * d,
    )
    .to(closeBtn, { opacity: 1, duration: 0.3 * d }, 0.35 * d);
}

export function closeDetail() {
  if (!root || !bg || !current || busy) return;
  const { shot, item, media, rotation, trigger } = current;
  busy = true;
  const d = reduce ? 0 : 1;
  const text = item.querySelectorAll<HTMLElement>('.detail__text > *');
  media.querySelector('video')?.pause();

  const back = offsetFrom(shot, media, rotation);

  gsap
    .timeline({
      onComplete: () => {
        shot.style.visibility = '';
        gsap.set(media, { clearProps: 'transform' });
        item.classList.remove('is-current');
        root.classList.remove('is-open');
        root.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('is-locked');
        current = null;
        busy = false;
        trigger?.focus({ preventScroll: true });
        document.dispatchEvent(new CustomEvent('detail:close'));
      },
    })
    .to(closeBtn, { opacity: 0, duration: 0.15 * d }, 0)
    .to(text, { opacity: 0, duration: 0.2 * d }, 0)
    .to(media, { ...back, duration: 0.6 * d, ease: 'power3.inOut' }, 0)
    .to(bg, { opacity: 0, duration: 0.4 * d, ease: 'power2.in' }, 0.2 * d);
}

closeBtn?.addEventListener('click', closeDetail);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDetail();
});

/** Shared opening: the name rises line by line, the corners arrive after it. */
export function enter(delay = 0.1) {
  if (reduce) return;
  gsap.from('.name .line > i', {
    yPercent: 115,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.09,
    delay,
  });
  gsap.from('[data-enter]', {
    opacity: 0,
    y: 10,
    duration: 0.7,
    ease: 'power2.out',
    stagger: 0.06,
    delay: delay + 0.55,
  });
}

export { reduce };
