import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

// Cloudflare Turnstile widget. Loads Cloudflare's script once and renders the check into a div.
// onToken gets the token when the visitor passes, and '' when it expires or fails.
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let loading;

function loadScript() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = SCRIPT_URL;
      s.async = true;
      s.defer = true;
      s.onload = () => resolve(window.turnstile);
      s.onerror = () => {
        loading = undefined;
        reject(new Error('Turnstile script failed to load'));
      };
      document.head.appendChild(s);
    });
  }
  return loading;
}

const Turnstile = forwardRef(function Turnstile({ siteKey, onToken, onError }, ref) {
  const box = useRef(null);
  const widget = useRef(null);
  const cb = useRef({ onToken, onError });
  cb.current = { onToken, onError };

  useImperativeHandle(ref, () => ({
    reset() {
      cb.current.onToken('');
      if (widget.current != null) window.turnstile?.reset(widget.current);
    },
  }));

  useEffect(() => {
    let gone = false;
    loadScript()
      .then((ts) => {
        if (gone || !box.current) return;
        widget.current = ts.render(box.current, {
          sitekey: siteKey,
          action: 'contact',
          theme: 'auto',
          callback: (t) => cb.current.onToken(t),
          'expired-callback': () => cb.current.onToken(''),
          'error-callback': () => {
            cb.current.onToken('');
            cb.current.onError?.();
          },
        });
      })
      .catch(() => cb.current.onError?.());
    return () => {
      gone = true;
      if (widget.current != null) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [siteKey]);

  return <div className="turnstile" ref={box} />;
});

export default Turnstile;
