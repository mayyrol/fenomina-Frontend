import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CarruselCards({ items, renderCard, visibleCount = 3, arrowsPosition = 'below' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = Math.max(0, items.length - visibleCount);

  const irAnterior = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const irSiguiente = () => setCurrentIndex((i) => Math.min(maxIndex, i + 1));

  const visibles = items.slice(currentIndex, currentIndex + visibleCount);

  const flechas = (
    <div style={styles.flechas}>
      <button
        style={{ ...styles.flechaBtn, ...(currentIndex === 0 ? styles.flechaDeshabilitada : {}) }}
        onClick={irAnterior}
        disabled={currentIndex === 0}
        aria-label="Anterior"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        style={{ ...styles.flechaBtn, ...(currentIndex >= maxIndex ? styles.flechaDeshabilitada : {}) }}
        onClick={irSiguiente}
        disabled={currentIndex >= maxIndex}
        aria-label="Siguiente"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );

  return (
    <div style={arrowsPosition === 'right' ? styles.contenedorFlechasDerecha : styles.contenedor}>
      <div style={styles.fila}>
        {visibles.map((item, i) => renderCard(item, currentIndex + i))}
      </div>
      {arrowsPosition === 'right' ? flechas : <div style={styles.flechasAbajo}>{flechas}</div>}
    </div>
  );
}

const styles = {
  contenedor: { display: 'flex', flexDirection: 'column', gap: '16px' },
  contenedorFlechasDerecha: { display: 'flex', alignItems: 'center', gap: '16px' },
  fila: { display: 'flex', gap: '18px', flex: 1 },
  flechasAbajo: { display: 'flex', justifyContent: 'center' },
  flechas: { display: 'flex', gap: '10px' },
  flechaBtn: {
    width: '34px', height: '34px', borderRadius: '50%', border: '1px solid rgba(3,65,35,0.2)',
    backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', color: '#034123',
  },
  flechaDeshabilitada: { opacity: 0.35, cursor: 'not-allowed' },
};