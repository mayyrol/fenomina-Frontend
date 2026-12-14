import { useRef, useState } from 'react';
import FotoCircular from './FotoCircular';
import { ACCEPT_FOTO, MENSAJE_FOTO_INVALIDA, esFotoValida } from '../../../services/usuarioFotoService';

export default function SelectorFoto({ archivo, urlActual, onSeleccionar, deshabilitado = false, children }) {
  const input = useRef(null);
  const [error, setError] = useState('');

  const elegir = (e) => {
    const elegido = e.target.files[0];
    e.target.value = ''; // permite volver a elegir el mismo archivo
    if (!elegido) return;

    const valida = esFotoValida(elegido);
    setError(valida ? '' : MENSAJE_FOTO_INVALIDA);
    onSeleccionar(valida ? elegido : null);
  };

  return (
    <div style={styles.fila}>
      <FotoCircular url={urlActual} archivo={archivo} />
      <div>
        <div style={styles.botones}>
          <button type="button" onClick={() => input.current.click()} disabled={deshabilitado} style={styles.btn}>
            {archivo || urlActual ? 'Cambiar foto' : 'Seleccionar foto'}
          </button>
          {children}
        </div>
        <input ref={input} type="file" accept={ACCEPT_FOTO} onChange={elegir} hidden />
        <p style={styles.ayuda}>PNG o JPG, máximo 5 MB.</p>
        {error && <span style={styles.error}>{error}</span>}
      </div>
    </div>
  );
}

const styles = {
  fila: { display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' },
  botones: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  btn: {
    padding: '8px 18px', backgroundColor: '#ffffff', color: '#0B662A',
    border: '1px solid #0B662A', borderRadius: '6px', fontSize: '13px',
    fontWeight: '700', cursor: 'pointer', fontFamily: 'Nunito, sans-serif',
  },
  ayuda: { fontSize: '11px', color: '#A3A3A3', marginTop: '8px' },
  error: { display: 'block', marginTop: '5px', fontSize: '12px', color: '#e53e3e' },
};