import { useEffect, useRef, useState } from 'react';
import { mediaUrl, posterUrl, videoUrl } from '../data/work';

/** Responsive project photo: 720px for small screens, 1600px for large. */
export function Photo({
  slug,
  src,
  alt,
  className = '',
  eager = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: {
  slug: string;
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <img
      src={mediaUrl(slug, src, 'sm')}
      srcSet={`${mediaUrl(slug, src, 'sm')} 720w, ${mediaUrl(slug, src)} 1600w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/**
 * Muted looping video that only loads/plays when on screen (saves data on mobile),
 * with its poster frame shown before. Respects reduced-motion.
 */
export function Loop({ slug, src, alt, className = '', url, poster }: { slug?: string; src?: string; alt: string; className?: string; url?: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const v = url ?? videoUrl(slug!, src!);
  const p = poster ?? posterUrl(slug!, src!);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true);
          el.play().catch(() => {});
        } else el.pause();
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      poster={p}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      src={active ? v : undefined}
    />
  );
}

/** Image or video, decided by kind. */
export function MediaItem({ slug, src, kind, alt, className, eager, sizes }: { slug: string; src: string; kind: 'img' | 'video'; alt: string; className?: string; eager?: boolean; sizes?: string }) {
  return kind === 'video' ? <Loop slug={slug} src={src} alt={alt} className={className} /> : <Photo slug={slug} src={src} alt={alt} className={className} eager={eager} sizes={sizes} />;
}
