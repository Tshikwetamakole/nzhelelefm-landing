import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setIsVisible(window.scrollY > 500);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      className="focus-ring fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-2xl bg-forest text-white shadow-lg transition hover:-translate-y-1 hover:bg-forest-soft sm:bottom-8 sm:right-8"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
    >
      <ArrowUp size={21} aria-hidden="true" />
    </button>
  );
}
