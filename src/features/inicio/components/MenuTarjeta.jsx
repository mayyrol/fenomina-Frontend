import { useState, useEffect, useRef } from 'react';
import { MoreVertical, Trash2 } from 'lucide-react';

export default function MenuTarjeta({ onEliminar }) {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    const cerrarFuera = (e) => {
      if (!ref.current?.contains(e.target)) setAbierto(false);
    };
    document.addEventListener('mousedown', cerrarFuera);
    return () => document.removeEventListener('mousedown', cerrarFuera);
  }, [abierto]);

  return (
    <div ref={ref} style={styles.contenedor} onClick={(e) => e.stopPropagation()}>
      <button style={styles.boton} onClick={() => setAbierto((v) => !v)} aria-label="Más opciones">
        <MoreVertical size={18} />
      </button>
      {abierto && (
        <div style={styles.menu}>
          <button
            style={styles.opcion}
            onClick={() => {
              setAbierto(false);
              onEliminar();
            }}
          >
            <Trash2 size={15} /> Eliminar
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  contenedor: { position: 'absolute', top: '10px', right: '8px', zIndex: 2 },
  boton: {
    width: '30px', height: '30px', borderRadius: '50%', border: 'none', background: 'transparent',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#5F5B6E',
  },
  menu: {
    position: 'absolute', top: '32px', right: 0, backgroundColor: '#fff', borderRadius: '8px',
    boxShadow: '0 6px 20px rgba(23,32,15,0.18)', padding: '4px',
  },
  opcion: {
    display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'transparent',
    padding: '8px 18px', fontSize: '13px', color: '#B42318', cursor: 'pointer',
    fontFamily: "'Hind', sans-serif", whiteSpace: 'nowrap',
  },
};