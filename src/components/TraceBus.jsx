// The remaining traces run past this project; the outermost one peels off to its pad.
function TraceBus({ remaining }) {
  const x = (remaining - 0.5) * 8;
  return (
    <div className="bus" aria-hidden="true">
      {Array.from({ length: remaining }, (_, n) => (
        <i key={n} className={n === remaining - 1 ? 'peeled' : undefined} style={{ '--n': n }} />
      ))}
      <svg viewBox="0 0 88 60">
        <path d={`M${x} 0V36L${x + 12} 48H74`} />
        <circle cx="79" cy="48" r="6" />
      </svg>
    </div>
  );
}

export default TraceBus;
