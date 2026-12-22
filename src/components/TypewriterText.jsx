import React, { useEffect, useState } from 'react';

export default function TypewriterText({ text, speed = 26, onDone, className = '' }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    if (!text) return;
    let idx = 0;
    const id = window.setInterval(() => {
      idx += 1;
      setDisplayed(text.slice(0, idx));
      if (idx >= text.length) {
        window.clearInterval(id);
        onDone?.();
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return (
    <span className={className}>
      {displayed}
      {displayed.length < (text?.length || 0) && (
        <span className="inline-block w-0.5 h-[1em] ml-0.5 align-middle bg-[var(--accent-pink)] animate-pulse" />
      )}
    </span>
  );
}
