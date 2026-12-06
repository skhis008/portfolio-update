import { useEffect, useRef, useState, type RefObject } from 'react';

export function useAnimationActive(
  ref: RefObject<Element | null>,
  rootMargin: string = '160px'
): boolean {
  const [isActive, setIsActive] = useState(true);
  const isInViewRef = useRef(true);

  useEffect(() => {
    const el = ref.current;
    const update = () => {
      setIsActive(isInViewRef.current && document.visibilityState === 'visible');
    };

    let observer: IntersectionObserver | undefined;
    if (el) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInViewRef.current = entry.isIntersecting;
          update();
        },
        { rootMargin }
      );
      observer.observe(el);
    }

    document.addEventListener('visibilitychange', update);
    update();

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [ref, rootMargin]);

  return isActive;
}
