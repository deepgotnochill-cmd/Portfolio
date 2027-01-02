'use client';

import { useEffect, useRef } from 'react';

type CursorState = 'default' | 'link' | 'media' | 'input';

function detectTargetState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return 'default';
  if (target.closest('input, textarea, select, [contenteditable="true"]')) return 'input';
  if (target.closest('a, button, [role="button"], summary, .spine button, .tab')) return 'link';
  if (target.closest('.showpiece, .card, figure, img, video, canvas, iframe')) return 'media';
  return 'default';
}

const SURFACE_SELECTOR = 'section, .showpiece, .card, article';
const CARD_SELECTOR = '.showpiece, .card, article, .tile';

export default function CursorGlow() {
  const haloRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const halo = haloRef.current;
    const bloom = bloomRef.current;
    const orb = orbRef.current;
    const ripple = rippleRef.current;
    if (!halo || !bloom || !orb || !ripple) return;

    document.documentElement.classList.add('cg-active');

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let ox = tx;
    let oy = ty;
    let hx = tx;
    let hy = ty;
    let scaleCurrent = 1;
    let scaleTarget = 1;
    let isDown = false;
    let rafId = 0;
    let running = false;
    let visible = false;
    let currentState: CursorState = 'default';
    let hotSurface: HTMLElement | null = null;
    let hotCard: HTMLElement | null = null;

    const setState = (next: CursorState) => {
      if (next === currentState) return;
      currentState = next;
      halo.dataset.state = next;
      bloom.dataset.state = next;
      orb.dataset.state = next;
      updateScaleTarget();
    };

    const updateScaleTarget = () => {
      if (isDown) {
        scaleTarget = 0.78;
      } else if (currentState === 'link') {
        scaleTarget = 1.65;
      } else if (currentState === 'media') {
        scaleTarget = 2.05;
      } else if (currentState === 'input') {
        scaleTarget = 0.65;
      } else {
        scaleTarget = 1;
      }
    };

    const clearHot = () => {
      if (hotSurface) {
        hotSurface.dataset.cgHot = 'false';
        hotSurface = null;
      }
      if (hotCard) {
        hotCard.dataset.cgHot = 'false';
        hotCard = null;
      }
    };

    const updateSurfaceGlow = (target: EventTarget | null, clientX: number, clientY: number) => {
      if (!(target instanceof Element)) {
        clearHot();
        return;
      }

      const nextCard = target.closest<HTMLElement>(CARD_SELECTOR);
      if (nextCard !== hotCard) {
        if (hotCard) hotCard.dataset.cgHot = 'false';
        hotCard = nextCard;
        if (hotCard) {
          hotCard.setAttribute('data-cg-card', '');
          hotCard.dataset.cgHot = 'true';
        }
      }

      const nextSurface = target.closest<HTMLElement>(SURFACE_SELECTOR);
      if (nextSurface !== hotSurface) {
        if (hotSurface) hotSurface.dataset.cgHot = 'false';
        hotSurface = nextSurface;
        if (hotSurface) {
          hotSurface.setAttribute('data-cg-surface', '');
          hotSurface.dataset.cgHot = 'true';
        }
      }

      if (hotSurface) {
        const rect = hotSurface.getBoundingClientRect();
        hotSurface.style.setProperty('--cg-mx', `${(clientX - rect.left).toFixed(1)}px`);
        hotSurface.style.setProperty('--cg-my', `${(clientY - rect.top).toFixed(1)}px`);
      }
    };

    const tick = () => {
      const dxO = tx - ox;
      const dyO = ty - oy;
      ox += dxO * 0.28;
      oy += dyO * 0.28;

      const dxH = tx - hx;
      const dyH = ty - hy;
      hx += dxH * 0.085;
      hy += dyH * 0.085;

      const ds = scaleTarget - scaleCurrent;
      scaleCurrent += ds * 0.2;

      const speed = Math.min(Math.hypot(dxO, dyO) * 0.01, 0.14);
      const angle = Math.atan2(dyO, dxO);

      halo.style.transform = `translate3d(${hx.toFixed(1)}px, ${hy.toFixed(1)}px, 0)`;
      bloom.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0) scale(${(scaleCurrent * 1.15).toFixed(3)})`;
      orb.style.transform =
        speed > 0.008
          ? `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0) rotate(${angle.toFixed(3)}rad) scale(${(scaleCurrent * (1 + speed)).toFixed(3)}, ${(scaleCurrent * (1 - speed * 0.42)).toFixed(3)})`
          : `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0) scale(${scaleCurrent.toFixed(3)})`;

      const settled =
        Math.abs(dxH) < 0.08 &&
        Math.abs(dyH) < 0.08 &&
        Math.abs(dxO) < 0.05 &&
        Math.abs(dyO) < 0.05 &&
        Math.abs(ds) < 0.005;

      if (settled) {
        running = false;
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        ox = tx;
        oy = ty;
        hx = tx;
        hy = ty;
        halo.dataset.visible = 'true';
        bloom.dataset.visible = 'true';
        orb.dataset.visible = 'true';
      }
      setState(detectTargetState(e.target));
      updateSurfaceGlow(e.target, e.clientX, e.clientY);
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isDown = true;
      updateScaleTarget();
      ripple.style.transform = `translate3d(${e.clientX.toFixed(1)}px, ${e.clientY.toFixed(1)}px, 0)`;
      ripple.classList.remove('is-active');
      void ripple.offsetWidth;
      ripple.classList.add('is-active');
      wake();
    };

    const onUp = () => {
      isDown = false;
      updateScaleTarget();
      wake();
    };

    const onLeave = () => {
      visible = false;
      halo.dataset.visible = 'false';
      bloom.dataset.visible = 'false';
      orb.dataset.visible = 'false';
      clearHot();
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      document.documentElement.classList.remove('cg-active');
      clearHot();
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={haloRef} className="cg-halo" data-visible="false" data-state="default" aria-hidden="true" />
      <div ref={bloomRef} className="cg-bloom" data-visible="false" data-state="default" aria-hidden="true" />
      <div ref={rippleRef} className="cg-ripple" aria-hidden="true" />
      <div ref={orbRef} className="cg-orb" data-visible="false" data-state="default" aria-hidden="true" />
    </>
  );
}