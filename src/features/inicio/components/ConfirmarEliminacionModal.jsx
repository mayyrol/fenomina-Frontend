import { useState } from 'react';

export default function ConfirmarEliminacionModal({ item, onCancelar, onConfirmar }) {
  const [eliminando, setEliminando] = useState(false);

  if (!item) return null;

  const confirmar = async () => {
    setEliminando(true);
    await onConfirmar();
    setEliminando(false);
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} role="alertdialog" aria-modal="true">
        <p style={styles.titulo}>¿Estás seguro?</p>
        <p style={styles.texto}>
          Se borrará esta publicación: <strong>{item.titulo}</strong>. Esta acción no se puede deshacer.
        </p>
        <div style={styles.botones}>
          <button style={styles.btnRegresar} onClick={onCancelar} disabled={eliminando}>
            No, regresar
          </button>
          <button style={styles.btnEliminar} onClick={confirmar} disabled={eliminando}>
            {eliminando ? 'Eliminando...' : 'Sí, seguro'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  },
  modal: {
    backgroundColor: '#fff', borderRadius: '16px', padding: '28px 32px', width: '420px', maxWidth: '92vw',
    fontFamily: "'Hind', sans-serif", textAlign: 'center',
  },
  titulo: { fontSize: '20px', fontWeight: 700, color: '#17200F', margin: '0 0 10px' },
  texto: { fontSize: '15px', color: '#4F4B5E', lineHeight: 1.5, margin: '0 0 22px' },
  botones: { display: 'flex', gap: '12px', justifyContent: 'center' },
  btnRegresar: {
    padding: '10px 22px', borderRadius: '8px', border: '1px solid #14602C', backgroundColor: '#fff',
    color: '#14602C', cursor: 'pointer', fontFamily: "'Hind', sans-serif", fontWeight: 600,
  },
  btnEliminar: {
    padding: '10px 22px', borderRadius: '8px', border: 'none', backgroundColor: '#B42318',
    color: '#fff', cursor: 'pointer', fontFamily: "'Hind', sans-serif", fontWeight: 600,
  },
};