import { useEffect, useState } from 'react';

export default function PageLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className="page-loader fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-background)]"
      role="status"
      aria-label="Loading AutoFlow AI"
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="h-10 w-10 rounded-xl"
          style={{
            background: 'var(--color-accent-gradient)',
            animation: 'pulseGlow 1s ease-in-out infinite',
          }}
        />
        <span className="text-sm text-[var(--color-text-muted)]">Loading AutoFlow AI…</span>
      </div>
    </div>
  );
}
