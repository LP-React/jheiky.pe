import { scroll } from 'motion';
import { finishedRabbitIndex, storyboardFrames } from './storyboard-frames';

// Each stop is where its chapter has fully arrived. The preceding interval is the fade.
const chapterStops = [0, 0.33, 0.70, 0.87];
const fadeLength = 0.078;
const clamp = (progress: number) => Math.min(1, Math.max(0, progress));

export function mountSceneTimeline(runway: HTMLElement) {
  const viewport = runway.querySelector<HTMLElement>('[data-scene-viewport]');
  const anchors = runway.querySelector<HTMLElement>('[data-scene-anchors]');
  const scenes = Array.from(viewport?.querySelectorAll<HTMLElement>(':scope > section') ?? []);
  if (!anchors || scenes.length !== chapterStops.length) return;

  const ids = scenes.map((scene) => scene.id);
  const header = document.querySelector('[data-experience-header]');
  const progressBar = document.querySelector<HTMLElement>('.reading-progress');
  const letterWords = scenes[1].querySelectorAll<HTMLElement>('[data-letter-word]');
  const knittingEnd = chapterStops[1] - fadeLength - 0.015;
  const packingEnd = chapterStops[2] - fadeLength;
  const motionAllowed = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 481px)');
  let stopScroll: VoidFunction | undefined;
  let activeChapter = 0;
  let target = 0;
  let displayed = 0;
  let previousTime = 0;
  let frame = 0;
  let crochetProgress: number | null = null;
  let giftProgress: number | null = null;
  let writtenWords = -1;

  // In the static version, the contact background can scroll underneath the fixed logo.
  const contactVisibility = new IntersectionObserver(([entry]) => {
    if (!runway.hasAttribute('data-cinematic')) header?.toggleAttribute('data-dark', entry.isIntersecting);
  }, { rootMargin: '0px 0px -88% 0px' });
  contactVisibility.observe(scenes[2]);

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
    const properties = ['--letter-opacity', '--letter-rise', '--gift-sparks', '--spark-rise'];
    if (progress === null) {
      properties.forEach((property) => gift.style.removeProperty(property));
      letterWords.forEach((word) => word.removeAttribute('data-written'));
      writtenWords = -1;
      return;
    }
    const wordCount = Math.floor(clamp((progress - 0.35) / 0.45) * letterWords.length);
    if (writtenWords !== wordCount) {
      letterWords.forEach((word, index) => word.toggleAttribute('data-written', index < wordCount));
      writtenWords = wordCount;
    }
    const arrival = clamp((progress - 0.28) / 0.18);
    const sparkle = Math.min(clamp((progress - 0.81) / 0.08), clamp((1 - progress) / 0.08));
    const values = [
      String(arrival), `${(1 - arrival) * 12}px`, String(sparkle), `${-10 * clamp((progress - 0.81) / 0.19)}px`,
    ];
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
    header?.toggleAttribute('data-dark', activeChapter === 2);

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
    const knitting = clamp(progress / knittingEnd);
    const packing = clamp((progress - knittingEnd) / (packingEnd - knittingEnd));
    const packingFrames = storyboardFrames.length - finishedRabbitIndex - 1;
    runway.dataset.artPosition = String(knitting * finishedRabbitIndex + packing * packingFrames);
    runway.style.setProperty('--art-opacity', String(outgoing > 1 ? 0 : outgoing === 1 ? 1 - blend : 1));
    runway.style.setProperty('--art-compose', String(clamp((packing - 0.2) / 0.35)));
    runway.style.setProperty('--art-pack', String(clamp(packing / 0.25)));
    runway.dispatchEvent(new Event('jheiky:story-art'));
    paintCrochet(knitting);
    paintGift(packing);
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
      runway.removeAttribute('data-art-loading');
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
    displayed = target = clamp(-anchors.getBoundingClientRect().top / anchors.offsetHeight);
    paint(displayed);

    // This track keeps the same length as the browser toolbars expand and collapse.
    stopScroll = scroll((progress) => {
      target = progress;
      if (!frame) frame = requestAnimationFrame(tick);
    }, { target: anchors, offset: ['start start', 'end start'] });
  };

  motionAllowed.addEventListener('change', sync);
  sync();
}
