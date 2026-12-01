import { useEffect, useRef, useState } from 'react';
import './RevampPopup.css';

export default function RevampPopup() {
  const [open, setOpen] = useState(true);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="revamp-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        className="revamp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="revamp-title"
        aria-describedby="revamp-desc"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="revamp-modal__close"
          aria-label="Close notice"
          onClick={() => setOpen(false)}
        >
          ×
        </button>

        <span className="revamp-modal__badge">Under Construction</span>

        <h2 id="revamp-title" className="revamp-modal__title">
          This page is being revamped by <span>The Digi Build</span>
        </h2>

        <p id="revamp-desc" className="revamp-modal__desc">
          We&apos;re crafting an upgraded experience for you. Stay tuned!
        </p>

        <div className="revamp-modal__actions">
          <button
            type="button"
            className="btn btn--primary revamp-modal__btn"
            onClick={() => setOpen(false)}
          >
            Got it, preview site
          </button>
        </div>
      </div>
    </div>
  );
}
