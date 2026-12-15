import { X, FileText } from 'lucide-react';

const archivos = import.meta.glob('../../../assets/foro_ilustracion.{png,svg}', {
  eager: true,
  import: 'default',
});
const ilustracion = Object.values(archivos)[0];

export default function NoticiaForoModal({ post, fecha, onClose, onVerArchivo }) {
  if (!post) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <article style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.encabezado}>
          <p style={styles.fecha}>
            <span>PUBLICADO</span>
            <span>–</span>
            <span>{fecha}</span>
          </p>
          <button style={styles.btnCerrar} onClick={onClose} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>

        <div style={styles.cuerpo}>
          {ilustracion && (
            <div style={styles.imagenCaja}>
              <img src={ilustracion} alt="" style={styles.imagen} />
            </div>
          )}

          <h2 style={styles.titulo}>{post.titulo}</h2>
          <p style={styles.texto}>{post.descripcion}</p>

          {post.archivoUrl && (
            <button style={styles.adjunto} onClick={() => onVerArchivo(post)}>
              <FileText size={22} color="#E5484D" />
              <span style={styles.adjuntoNombre}>{post.archivoNombre}</span>
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.55)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  },
  modal: {
    backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #0F6B2B',
    width: '860px', maxWidth: '94vw', maxHeight: '92vh', display: 'flex', flexDirection: 'column',
    fontFamily: "'Hind', sans-serif",
  },
  encabezado: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 26px 0',
  },
  fecha: {
    display: 'flex', gap: '10px', margin: 0, fontSize: '12px', fontWeight: 700,
    letterSpacing: '0.5px', color: '#17200F',
  },
  btnCerrar: {
    border: 'none', background: 'rgba(3,65,35,0.08)', borderRadius: '50%', width: '34px', height: '34px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#034123',
  },
  cuerpo: { padding: '14px 26px 26px', overflowY: 'auto', minHeight: 0 },
  imagenCaja: {
    backgroundColor: '#F6F8F7', borderRadius: '6px', height: '190px', marginBottom: '22px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  imagen: { maxHeight: '160px', maxWidth: '80%', objectFit: 'contain' },
  titulo: {
    fontSize: '24px', fontWeight: 700, color: '#17200F', lineHeight: 1.3, margin: '0 0 16px',
    overflowWrap: 'anywhere',
  },
  texto: {
    fontSize: '15px', color: '#2B2B33', lineHeight: 1.6, margin: '0 0 24px',
    whiteSpace: 'pre-wrap', overflowWrap: 'anywhere',
  },
  adjunto: {
    display: 'inline-flex', alignItems: 'center', gap: '10px', maxWidth: '100%',
    backgroundColor: '#1F1F1F', color: '#fff', border: 'none', borderRadius: '6px',
    padding: '10px 18px', cursor: 'pointer', fontFamily: "'Hind', sans-serif", fontSize: '14px',
  },
  adjuntoNombre: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
};