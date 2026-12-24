'use client';
import NextImage, { type ImageProps } from 'next/image';
import { useEffect, useState } from 'react';
import previews from '@/lib/image-previews.json';

/** Serve existing assets without re-encoding; retain a preview during requests and retry errors. */
export default function ResilientImage({ src, style, onError, ...props }: ImageProps) {
  const [attempt, setAttempt] = useState(0);
  const preview = typeof src === 'string' ? (previews as Record<string, string>)[src] : undefined;
  useEffect(() => {
    const retry = () => setAttempt(0);
    window.addEventListener('online', retry);
    return () => window.removeEventListener('online', retry);
  }, []);
  return <NextImage {...props} src={src} unoptimized loading={props.preload ? undefined : 'eager'} key={`${String(src)}-${attempt}`}
    style={{ backgroundImage: preview ? `url("${preview}")` : undefined, backgroundSize: 'cover', backgroundPosition: 'center', ...style }}
    onError={event => { setAttempt(value => Math.min(2, value + 1)); onError?.(event); }} />;
}
