import { useEffect, useState } from 'react';

function TypedText({ text }) {
  const [count, setCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0
  );

  useEffect(() => {
    if (count >= text.length) return;
    const timer = setTimeout(() => setCount(count + 1), 90);
    return () => clearTimeout(timer);
  }, [count, text]);

  return (
    <span role="text" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}<span className="cursor">_</span></span>
    </span>
  );
}

export default TypedText;
