'use client';

import { useEffect } from 'react';

type InterestSpec = {
  match: string;
  num: string;
  tags: string;
  accent: string;
};

const INTEREST_SPECS: InterestSpec[] = [
  { match: 'AI AND MACHINE LEARNING', num: '01', tags: 'MODELS · AGENTS · DATA', accent: '#60d2ff' },
  { match: 'FULL-STACK ENGINEERING', num: '02', tags: 'NEXT.JS · EDGE · SYSTEMS', accent: '#7aa7ff' },
  { match: 'ROBOTICS', num: '03', tags: 'ESP32 · CONTROL · SENSORS', accent: '#4de8c2' },
  { match: 'FOOTBALL', num: '04', tags: 'TACTICS · PACE · MATCHDAY', accent: '#5be09a' },
  { match: 'FITNESS', num: '05', tags: 'STRENGTH · CONSISTENCY', accent: '#ffbe6b' },
  { match: 'ANIME', num: '06', tags: 'STORY · CINEMATOGRAPHY', accent: '#b68cff' },
  { match: 'YOUTUBE', num: '07', tags: 'VIDEO · TECH · STORYTELLING', accent: '#ff7b82' },
  { match: 'LANGUAGES', num: '08', tags: 'CODE · HUMAN · NUANCE', accent: '#9ee5f5' },
];

function enhanceInterests() {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>('#beyond div, #beyond li, #beyond a, #beyond button, section div, section li')
  );

  for (const el of candidates) {
    if (el.dataset.ixEnhanced === 'true') continue;
    // Skip container elements that hold multiple children rows
    const raw = (el.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase();
    const spec = INTEREST_SPECS.find((s) => raw === s.match);
    if (!spec) continue;

    // Pick the outermost pill-box row representing just this single label
    const parent = el.parentElement;
    if (parent) {
      const parentText = (parent.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase();
      if (parentText === spec.match && parent.tagName !== 'SECTION') continue;
    }

    el.dataset.ixEnhanced = 'true';
    el.classList.add('ix-item');
    el.style.setProperty('--ix-accent', spec.accent);

    if (parent) {
      parent.classList.add('ix-list');
    }

    // Wrap existing label safely
    const rail = document.createElement('span');
    rail.className = 'ix-rail';
    rail.setAttribute('aria-hidden', 'true');

    const titleWrap = document.createElement('span');
    titleWrap.className = 'ix-title-wrap';

    const num = document.createElement('span');
    num.className = 'ix-num';
    num.textContent = spec.num;

    const existingNodes = Array.from(el.childNodes);
    titleWrap.appendChild(num);
    for (const node of existingNodes) {
      titleWrap.appendChild(node);
    }

    const meta = document.createElement('span');
    meta.className = 'ix-meta';
    meta.setAttribute('aria-hidden', 'true');

    const tags = document.createElement('span');
    tags.className = 'ix-tags';
    tags.textContent = spec.tags;

    const pulse = document.createElement('span');
    pulse.className = 'ix-pulse';
    pulse.innerHTML = '<i></i><i></i><i></i>';

    const arrow = document.createElement('span');
    arrow.className = 'ix-arrow';
    arrow.textContent = '↗';

    meta.appendChild(tags);
    meta.appendChild(pulse);
    meta.appendChild(arrow);

    el.appendChild(rail);
    el.appendChild(titleWrap);
    el.appendChild(meta);

    const triggerBurst = () => {
      el.classList.remove('ix-burst');
      void el.offsetWidth;
      el.classList.add('ix-burst');
    };
    el.addEventListener('pointerenter', triggerBurst, { passive: true });
    el.addEventListener('pointerdown', triggerBurst, { passive: true });

    el.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--ix-mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        el.style.setProperty('--ix-my', `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  }
}

export default function InterestsEnhance() {
  useEffect(() => {
    enhanceInterests();

    const timer = window.setTimeout(enhanceInterests, 450);
    const observer = new MutationObserver(() => {
      enhanceInterests();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return null;
}