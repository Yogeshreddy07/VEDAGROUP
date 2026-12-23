'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Counts down and returns the visitor to the home page, with the option to stay.
export function RedirectToast({ seconds = 10 }: { seconds?: number }) {
  const router = useRouter();
  const [left, setLeft] = useState(seconds);
  const [shown, setShown] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  useEffect(() => { const t = setTimeout(() => setShown(true), 500); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (cancelled || !shown) return;
    if (left <= 0) { router.replace('/'); return; }
    const t = setTimeout(() => setLeft(l => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left, cancelled, shown, router]);

  return (
    <div className={'rt' + (shown && !cancelled ? ' is-shown' : '')} role="status" aria-live="polite" style={{ ['--rt-dur' as string]: seconds + 's' }}>
      <div className="rt-body">
        <span className="rt-ring" aria-hidden="true">
          <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" /><circle className="rt-ring-fill" cx="18" cy="18" r="16" /></svg>
          <span>{Math.max(left, 0)}</span>
        </span>
        <div className="rt-text">
          <p className="rt-title">Taking you home</p>
          <p>Redirecting in {Math.max(left, 0)} second{left === 1 ? '' : 's'}.</p>
        </div>
      </div>
      <div className="rt-actions">
        <button type="button" onClick={() => setCancelled(true)}>Stay here</button>
        <button type="button" className="rt-go" onClick={() => router.replace('/')}>Go now</button>
      </div>
    </div>
  );
}
