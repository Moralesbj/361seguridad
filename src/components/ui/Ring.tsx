/**
 * Anillo de 361 marcas, el motivo gráfico del sitio: retoma el borde circular
 * del emblema y el nombre de la empresa. La última marca se destaca en amarillo suave.
 */
const MARKS = 361;

function path(filter: (i: number) => boolean, inner: number) {
  let d = "";
  for (let i = 0; i < MARKS; i++) {
    if (!filter(i)) continue;
    const a = (i / MARKS) * Math.PI * 2;
    const [s, c] = [Math.sin(a), -Math.cos(a)];
    d += `M${(500 + s * inner).toFixed(1)} ${(500 + c * inner).toFixed(1)}L${(500 + s * 496).toFixed(1)} ${(500 + c * 496).toFixed(1)}`;
  }
  return d;
}

const minor = path((i) => i % 10 !== 0 && i !== MARKS - 1, 478);
const major = path((i) => i % 10 === 0 && i !== MARKS - 1, 462);
const last = path((i) => i === MARKS - 1, 440);

export function Ring({ className = "", animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden="true" className={className} fill="none">
      <g className={animated ? "ring-sweep" : undefined} stroke="currentColor">
        <path d={minor} strokeWidth="2" opacity=".55" />
        <path d={major} strokeWidth="3" />
      </g>
      <path d={last} stroke="#f9eab6" strokeWidth="6" className={animated ? "ring-last" : undefined} />
    </svg>
  );
}
