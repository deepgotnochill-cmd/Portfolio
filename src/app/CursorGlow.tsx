'use client';

import { useEffect, useRef } from 'react';

type CursorState = 'default' | 'link' | 'media' | 'input';

function detectTargetState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return 'default';
  if (target.closest('input, textarea, select, [contenteditable="true"]')) return 'input';
  if (target.closest('a, button, [role="button"], summary, .spine button')) return 'link';
  if (target.closest('.showpiece, .card, figure, img, video, canvas')) return 'media';
  return 'default';
}

export default function CursorGlow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = rootRef.current;
    const halo = haloRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const ripple = rippleRef.current;
    if (!root || !halo || !ring || !dot || !ripple) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let hx = tx;
    let hy = ty;
    let rx = tx;
    let ry = ty;
    let rafId = 0;
    let running = false;
    let active = false;
    let currentState: CursorState = 'default';

    const setState = (next: CursorState) => {
      if (next === currentState) return;
      currentState = next;
      root.dataset.state = next;
    };

    const tick = () => {
      const dxR = tx - rx;
      const dyR = ty - ry;
      rx += dxR * 0.24;
      ry += dyR * 0.24;

      const dxH = tx - hx;
      const dyH = ty - hy;
      hx += dxH * 0.085;
      hy += dyH * 0.085;

      const speed = Math.min(Math.hypot(dxR, dyR) * 0.011, 0.16);
      const angle = Math.atan2(dyR, dxR);

      halo.style.transform = `translate3d(${hx.toFixed(1)}px, ${hy.toFixed(1)}px, 0)`;
      ring.style.transform =
        speed > 0.008
          ? `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) rotate(${angle.toFixed(3)}rad) scale(${(1 + speed).toFixed(3)}, ${(1 - speed * 0.45).toFixed(3)})`
          : `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      dot.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;

      const settled =
        Math.abs(dxH) < 0.08 &&
        Math.abs(dyH) < 0.08 &&
        Math.abs(dxR) < 0.05 &&
        Math.abs(dyR) < 0.05;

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
      if (!active) {
        active = true;
        hx = tx;
        hy = ty;
        rx = tx;
        ry = ty;
        root.dataset.active = 'true';
      }
      setState(detectTargetState(e.target));
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      root.dataset.down = 'true';
      ripple.style.transform = `translate3d(${e.clientX.toFixed(1)}px, ${e.clientY.toFixed(1)}px, 0)`;
      ripple.classList.remove('is-active');
      void ripple.offsetWidth;
      ripple.classList.add('is-active');
    };

    const onUp = () => {
      root.dataset.down = 'false';
    };

    const onLeave = () => {
      active = false;
      root.dataset.active = 'false';
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="cg-root" data-active="false" data-state="default" data-down="false" aria-hidden="true">
      <div ref={haloRef} className="cg-halo" />
      <div ref={ringRef} className="cg-ring">
        <div className="cg-ring-inner" />
      </div>
      <div ref={dotRef} className="cg-dot" />
      <div ref={rippleRef} className="cg-ripple" />
    </div>
  );
}