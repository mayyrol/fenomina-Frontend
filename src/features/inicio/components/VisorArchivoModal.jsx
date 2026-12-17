import { useState, useEffect } from 'react';
import { X, FileWarning, Maximize2, Minimize2 } from 'lucide-react';
import { descargarArchivo } from '../../../services/inicioService';

export default function VisorArchivoModal({ visible, onClose, titulo, descripcion, fecha, archivoUrl, archivoNombre }) {
  const [descarga, setDescarga] = useState({ url: null, error: false });
  const [expandido, setExpandido] = useState(false);

  useEffect(() => {
    if (!visible || !archivoUrl) return;
    let cancelado = false;
    let objectUrl = null;

    descargarArchivo(archivoUrl)
      .then(({ data }) => {
        if (cancelado) return;
        objectUrl = URL.createObjectURL(data);
        setDescarga({ url: objectUrl, error: false });
      })
      .catch(() => {
        if (!cancelado) setDescarga({ url: null, error: true });
      });

    return () => {
      cancelado = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setDescarga({ url: null, error: false });
    };
  }, [visible, archivoUrl]);

  if (!visible) return null;

  const nombre = (archivoNombre || '').toLowerCase();
  const esPdf = nombre.endsWith('.pdf');
  const esImagen = /\.(png|jpe?g|webp|gif)$/.test(nombre);

  const cerrar = () => {
    setExpandido(false);
    onClose();
  };

  return (
    <div style={styles.overlay} onClick={cerrar}>
      <div
        style={{ ...styles.modal, ...(expandido ? styles.modalExpandido : {}) }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={styles.header}>
          <div>
            <p style={styles.titulo}>{titulo}</p>
            {fecha && <p style={styles.fecha}>{fecha}</p>}
          </div>
          <div style={styles.acciones}>
            {archivoUrl && (
              <button
                style={styles.btnIcono}
                onClick={() => setExpandido((v) => !v)}
                title={expandido ? 'Reducir' : 'Expandir'}
                aria-label={expandido ? 'Reducir' : 'Expandir'}
              >
                {expandido ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
            )}
            <button style={styles.btnIcono} onClick={cerrar} aria-label="Cerrar">
              <X size={20} />
            </button>
          </div>
        </div>

        {descripcion && !expandido && <p style={styles.descripcion}>{descripcion}</p>}

        <div style={styles.visorArchivo}>
          {!archivoUrl || descarga.error ? (
            <div style={styles.sinArchivo}>
              <FileWarning size={48} color="#A3A3A3" />
              <p style={styles.sinArchivoTexto}>
                {descarga.error ? 'No se pudo cargar el archivo.' : 'No hay archivo cargado todavía.'}
              </p>
            </div>
          ) : !descarga.url ? (
            <p style={styles.sinArchivoTexto}>Cargando archivo...</p>
          ) : esPdf ? (
            <iframe src={descarga.url} title={archivoNombre || titulo} style={styles.iframe} />
          ) : esImagen ? (
            <img src={descarga.url} alt={archivoNombre || titulo} style={styles.imagen} />
          ) : (
            <a href={descarga.url} download={archivoNombre} style={styles.enlace}>Descargar archivo</a>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.55)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  },
  modal: {
    backgroundColor: '#fff', borderRadius: '18px', padding: '28px 32px',
    width: '1000px', maxWidth: '92vw', height: '90vh',
    display: 'flex', flexDirection: 'column', gap: '14px',
  },
  modalExpandido: {
    width: '98vw', maxWidth: '98vw', height: '97vh', padding: '14px 18px', borderRadius: '12px',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' },
  acciones: { display: 'flex', gap: '8px', flexShrink: 0 },
  titulo: { fontSize: '22px', fontWeight: '800', color: '#034123', margin: 0 },
  fecha: { fontSize: '13px', color: '#6a8a78', marginTop: '4px' },
  btnIcono: {
    border: 'none', background: 'rgba(3,65,35,0.08)', borderRadius: '50%', width: '36px', height: '36px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#034123',
  },
  descripcion: {
    fontSize: '15px', color: '#4a6a58', lineHeight: 1.6, margin: 0, maxHeight: '96px', overflowY: 'auto',
  },
  visorArchivo: {
    flex: 1, minHeight: 0, borderRadius: '12px', border: '1px solid rgba(3,65,35,0.12)',
    overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f6faf8',
  },
  iframe: { width: '100%', height: '100%', border: 'none' },
  imagen: { width: '100%', height: '100%', objectFit: 'contain' },
  sinArchivo: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', color: '#A3A3A3' },
  sinArchivoTexto: { fontSize: '14px', margin: 0 },
  enlace: { color: '#0B662A', fontWeight: '700', textDecoration: 'underline' },
};