'use client';
import { useEffect } from 'react';

export function InnerPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-inner-page]');
    if (!page) return;
    const ready = () => {
      if (!document.documentElement.classList.contains('booting')) {
        page.dataset.ready = 'true';
        observer.disconnect();
      }
    };
    const observer = new MutationObserver(ready);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    ready();
    return () => observer.disconnect();
  },[]);
  return null;
}
