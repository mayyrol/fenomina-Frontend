import { X, FileWarning } from 'lucide-react';

export default function VisorArchivoModal({ visible, onClose, titulo, descripcion, fecha, archivoUrl, archivoNombre }) {
  if (!visible) return null;

  const nombre = (archivoNombre || '').toLowerCase();
  const esPdf = nombre.endsWith('.pdf');
  const esImagen = /\.(png|jpe?g|webp|gif)$/.test(nombre);

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div>
            <p style={styles.titulo}>{titulo}</p>
            {fecha && <p style={styles.fecha}>{fecha}</p>}
          </div>
          <button style={styles.btnCerrar} onClick={onClose} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>

        {descripcion && <p style={styles.descripcion}>{descripcion}</p>}

        <div style={styles.visorArchivo}>
          {!archivoUrl ? (
            <div style={styles.sinArchivo}>
              <FileWarning size={40} color="#A3A3A3" />
              <p style={styles.sinArchivoTexto}>No hay archivo cargado todavía.</p>
            </div>
          ) : esPdf ? (
            <iframe src={archivoUrl} title={archivoNombre || titulo} style={styles.iframe} />
          ) : esImagen ? (
            <img src={archivoUrl} alt={archivoNombre || titulo} style={styles.imagen} />
          ) : (
            <a href={archivoUrl} target="_blank" rel="noreferrer" style={styles.enlace}>
              Abrir archivo en una nueva pestaña
            </a>
          )}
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
    backgroundColor: '#fff', borderRadius: '18px', padding: '28px 32px', width: '640px',
    maxWidth: '92vw', maxHeight: '88vh', display: 'flex', flexDirection: 'column', gap: '14px',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  titulo: { fontSize: '19px', fontWeight: '800', color: '#034123', margin: 0 },
  fecha: { fontSize: '12px', color: '#6a8a78', marginTop: '4px' },
  btnCerrar: {
    border: 'none', background: 'rgba(3,65,35,0.08)', borderRadius: '50%', width: '32px', height: '32px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#034123',
  },
  descripcion: { fontSize: '14px', color: '#4a6a58', lineHeight: 1.6, margin: 0 },
  visorArchivo: {
    flex: 1, minHeight: '380px', borderRadius: '12px', border: '1px solid rgba(3,65,35,0.12)',
    overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f6faf8',
  },
  iframe: { width: '100%', height: '420px', border: 'none' },
  imagen: { maxWidth: '100%', maxHeight: '420px', objectFit: 'contain' },
  sinArchivo: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', color: '#A3A3A3' },
  sinArchivoTexto: { fontSize: '14px', margin: 0 },
  enlace: { color: '#0B662A', fontWeight: '700', textDecoration: 'underline' },
};