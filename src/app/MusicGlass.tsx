'use client';

import { useEffect } from 'react';

function enhanceMusicCards() {
  const scope = document.querySelector('#beyond') || document.body;
  const imgs = Array.from(scope.querySelectorAll<HTMLImageElement>('img'));

  for (const img of imgs) {
    if (img.dataset.mgDone === 'true') continue;
    const rect = img.getBoundingClientRect();
    // Skip hero portraits, tiny icons, or giant showcase banners
    if (rect.width < 80 || rect.width > 420 || rect.height < 60 || rect.height > 320) continue;

    // Walk up 1-2 levels to find the rounded padded card box wrapping this album cover
    let card: HTMLElement | null = img.parentElement;
    if (!card) continue;

    // Prefer the direct padded card container if its parent is the horizontal strip
    if (card.parentElement) {
      const cardRect = card.getBoundingClientRect();
      const parentRect = card.parentElement.getBoundingClientRect();
      const isHorizontalStrip = parentRect.width > cardRect.width * 2.1;
      if (!isHorizontalStrip && card.parentElement.parentElement) {
        const gpRect = card.parentElement.parentElement.getBoundingClientRect();
        if (gpRect.width > card.parentElement.getBoundingClientRect().width * 2.1) {
          card = card.parentElement;
        }
      }
    }

    // Ensure it looks like a music strip card (part of a multi-item horizontal row)
    const strip = card.parentElement;
    if (!strip || strip.children.length < 3) continue;

    img.dataset.mgDone = 'true';
    img.classList.add('mg-cover');
    card.classList.add('mg-card');
    strip.classList.add('mg-strip');

    // Keep intrinsic height when image becomes absolutely positioned
    const cardRect = card.getBoundingClientRect();
    if (cardRect.height >= 80 && !card.style.minHeight) {
      card.style.minHeight = `${Math.round(Math.max(cardRect.height, 148))}px`;
    }

    // Cursor-tracking glass specular highlight
    card.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        const r = card!.getBoundingClientRect();
        card!.style.setProperty('--mg-mx', `${(e.clientX - r.left).toFixed(1)}px`);
        card!.style.setProperty('--mg-my', `${(e.clientY - r.top).toFixed(1)}px`);
      },
      { passive: true }
    );

    // Clean hover-to-play / leave-to-stop for any <audio> inside the card
    card.addEventListener('pointerenter', () => {
      card!.dataset.mgPlaying = 'true';
      const audio = card!.querySelector<HTMLAudioElement>('audio');
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    });

    card.addEventListener('pointerleave', () => {
      card!.dataset.mgPlaying = 'false';
      const audio = card!.querySelector<HTMLAudioElement>('audio');
      if (audio) {
        audio.pause();
      }
    });
  }
}

export default function MusicGlass() {
  useEffect(() => {
    enhanceMusicCards();
    const t1 = window.setTimeout(enhanceMusicCards, 350);
    const t2 = window.setTimeout(enhanceMusicCards, 1100);
    const observer = new MutationObserver(() => enhanceMusicCards());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      observer.disconnect();
    };
  }, []);

  return null;
}