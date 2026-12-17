import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CarruselCards({ items, renderCard, visibleCount = 3, arrowsPosition = 'below' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = Math.max(0, items.length - visibleCount);
  if (currentIndex > maxIndex) setCurrentIndex(maxIndex);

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

    if (arrowsPosition === 'left') {
      return (
        <div style={styles.contenedorFlechasIzquierda}>
          <div style={styles.flechasIzquierda}>{flechas}</div>
          <div style={styles.filaAncha}>
            {visibles.map((item, i) => renderCard(item, currentIndex + i))}
          </div>
        </div>
      );
    }

    return (
      <div style={arrowsPosition === 'right' ? styles.contenedorFlechasDerecha : styles.contenedor}>
        <div style={styles.fila}>
          {visibles.map((item, i) => renderCard(item, currentIndex + i))}
        </div>
        {arrowsPosition === 'right'
          ? <div style={styles.flechasDerecha}>{flechas}</div>
          : <div style={styles.flechasAbajo}>{flechas}</div>}
      </div>
    );
  }

  const styles = {
    contenedor: { display: 'flex', flexDirection: 'column', gap: '16px' },
    contenedorFlechasDerecha: { display: 'flex', alignItems: 'flex-start', gap: '30px' },
    flechasDerecha: { marginTop: '152px' },
    contenedorFlechasIzquierda: { display: 'flex', alignItems: 'flex-start', gap: '30px' },
    flechasIzquierda: { marginTop: '176px' },
    fila: { display: 'flex', gap: '30px' },
    filaAncha: { display: 'flex', gap: '30px' },
    flechasAbajo: { display: 'flex', justifyContent: 'center' },
    flechas: { display: 'flex', gap: '8px' },
    flechaBtn: {
      width: '26px', height: '26px', borderRadius: '50%', border: '1.5px solid #8FAF9A',
      backgroundColor: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', color: '#5F8A6E',
    },
    flechaDeshabilitada: { opacity: 0.5, cursor: 'not-allowed' },
  };