import { scroll } from 'motion';

// Each stop is where its chapter has fully arrived. The preceding interval is the fade.
const chapterStops = [0, 0.36, 0.61, 0.85];
const fadeLength = 0.078;
const clamp = (progress: number) => Math.min(1, Math.max(0, progress));

export function mountSceneTimeline(runway: HTMLElement) {
  const viewport = runway.querySelector<HTMLElement>('[data-scene-viewport]');
  const anchors = runway.querySelector<HTMLElement>('[data-scene-anchors]');
  const scenes = Array.from(viewport?.querySelectorAll<HTMLElement>(':scope > section') ?? []);
  if (!anchors || scenes.length !== chapterStops.length) return;

  const ids = scenes.map((scene) => scene.id);
  const progressBar = document.querySelector<HTMLElement>('.reading-progress');
  const motionAllowed = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 481px)');
  let stopScroll: VoidFunction | undefined;
  let activeChapter = 0;
  let target = 0;
  let displayed = 0;
  let previousTime = 0;
  let frame = 0;
  let crochetProgress: number | null = null;
  let giftProgress: number | null = null;

  const paintCrochet = (progress: number | null) => {
    if (progress === crochetProgress) return;
    crochetProgress = progress;
    const crochet = scenes[0];
    if (progress === null) delete crochet.dataset.progress;
    else crochet.dataset.progress = String(progress);
    crochet.dispatchEvent(new CustomEvent('jheiky:crochet-progress', { detail: progress }));
  };

  const paintGift = (progress: number | null) => {
    if (giftProgress === progress) return;
    giftProgress = progress;
    const gift = scenes[1];
    const properties = ['--ink-first', '--ink-second', '--ink-third', '--gift-sparks', '--spark-rise', '--gift-entry'];
    if (progress === null) {
      properties.forEach((property) => gift.style.removeProperty(property));
      return;
    }
    const ink = [0.03, 0.29, 0.55].map((start) => `${clamp((progress - start) / 0.23) * 100}%`);
    const sparkle = Math.min(clamp((progress - 0.75) / 0.08), clamp((1 - progress) / 0.1));
    const values = [...ink, String(sparkle), `${-14 * clamp((progress - 0.75) / 0.25)}px`, `${(1 - clamp(progress / 0.24)) * 24}px`];
    properties.forEach((property, index) => gift.style.setProperty(property, values[index]));
  };

  const paint = (progress: number) => {
    let outgoing = 0;
    while (outgoing + 1 < scenes.length && progress >= chapterStops[outgoing + 1]) outgoing++;

    const incoming = outgoing + 1;
    const nextStop = chapterStops[incoming];
    const ratio = nextStop === undefined ? 0 : clamp((progress - (nextStop - fadeLength)) / fadeLength);
    const blend = ratio * ratio * (3 - 2 * ratio);
    activeChapter = blend >= 0.5 ? incoming : outgoing;

    scenes.forEach((scene, index) => {
      const visible = index === outgoing || (index === incoming && blend > 0);
      scene.toggleAttribute('data-visible', visible);
      scene.inert = index !== activeChapter;
      if (!visible) return;
      const copyOpacity = index === incoming ? clamp((ratio - 0.55) / 0.45) : 1 - clamp(ratio / 0.45);
      scene.toggleAttribute('data-copy-hidden', copyOpacity === 0);
      scene.style.setProperty('--scene-copy-opacity', String(copyOpacity));
      scene.style.setProperty('--scene-opacity', String(index === incoming ? blend : 1));
      scene.style.setProperty('--copy-offset', index === incoming ? `${(1 - copyOpacity) * 12}px` : `${(copyOpacity - 1) * 8}px`);
    });

    progressBar?.style.setProperty('transform', `scaleX(${progress})`);
    paintCrochet(clamp(progress / (chapterStops[1] - fadeLength)));
    paintGift(clamp((progress - chapterStops[1]) / (chapterStops[2] - fadeLength - chapterStops[1])));
  };

  const tick = (time: number) => {
    const delta = previousTime ? Math.min(time - previousTime, 50) : 16;
    previousTime = time;
    displayed += (target - displayed) * (1 - Math.exp(-delta / 65));
    const settled = Math.abs(target - displayed) < 0.00035;
    if (settled) displayed = target;
    paint(displayed);
    frame = settled ? 0 : requestAnimationFrame(tick);
    if (settled) previousTime = 0;
  };

  const sync = () => {
    if (!motionAllowed.matches) {
      if (!stopScroll) return;
      stopScroll();
      stopScroll = undefined;
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      anchors.replaceChildren();
      delete runway.dataset.cinematic;
      scenes.forEach((scene, index) => {
        scene.id = ids[index];
        scene.inert = false;
        delete scene.dataset.visible;
        delete scene.dataset.copyHidden;
        scene.style.removeProperty('--scene-copy-opacity');
        scene.style.removeProperty('--scene-opacity');
        scene.style.removeProperty('--copy-offset');
      });
      progressBar?.style.removeProperty('transform');
      paintCrochet(null);
      paintGift(null);
      scenes[activeChapter].scrollIntoView({ behavior: 'instant' });
      return;
    }
    if (stopScroll) return;

    const hash = location.hash.slice(1);
    const requestedChapter = ids.indexOf(hash);
    const initialChapter = requestedChapter >= 0 ? requestedChapter : activeChapter;
    const markers = scenes.map((scene, index) => {
      const marker = document.createElement('div');
      marker.id = ids[index];
      marker.style.top = `${chapterStops[index] * 100}%`;
      scene.removeAttribute('id');
      return marker;
    });
    anchors.replaceChildren(...markers);
    runway.dataset.cinematic = '';
    if (initialChapter > 0 || hash === ids[0]) {
      markers[initialChapter].scrollIntoView({ behavior: 'instant' });
    }
    displayed = target = clamp(-runway.getBoundingClientRect().top / (runway.offsetHeight - (viewport?.offsetHeight ?? 0)));
    paint(displayed);

    stopScroll = scroll((progress) => {
      target = progress;
      if (!frame) frame = requestAnimationFrame(tick);
    }, { target: runway, offset: ['start start', 'end end'] });
  };

  motionAllowed.addEventListener('change', sync);
  sync();
}
