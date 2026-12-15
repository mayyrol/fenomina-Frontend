import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';

export default function FormularioRecursoModal({
  visible,
  onClose,
  onGuardar,
  tituloModal,
  valoresIniciales = { titulo: '', descripcion: '', archivoNombre: null },
  mostrarTitulo = true,
  mostrarDescripcion = true,
  accept = '.pdf,.jpg,.jpeg,.png', maxTitulo, requiereArchivo = false, filasDescripcion = 4,
}) {
  const [titulo, setTitulo] = useState(valoresIniciales.titulo || '');
  const [descripcion, setDescripcion] = useState(valoresIniciales.descripcion || '');
  const [archivo, setArchivo] = useState(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (visible) {
      setTitulo(valoresIniciales.titulo || '');
      setDescripcion(valoresIniciales.descripcion || '');
      setArchivo(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  const handleArchivo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('El archivo supera el máximo de 5 MB.');
      e.target.value = '';
      return;
    }
    setArchivo(file);
  };

  const incompleto = (mostrarTitulo && !titulo.trim()) || (requiereArchivo && !archivo);

  const handleGuardar = async () => {
    setGuardando(true);
    await onGuardar({ titulo: titulo.trim(), descripcion, archivo });
    setGuardando(false);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <p style={styles.tituloModal}>{tituloModal}</p>
          <button style={styles.btnCerrar} onClick={onClose} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>

        {mostrarTitulo && (
          <label style={styles.campo}>
            <span style={styles.label}>Título</span>
            <input
              style={styles.input}
              maxLength={maxTitulo}
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej. Fechas DIAN"
            />
          </label>
        )}

        {mostrarDescripcion && (
          <label style={styles.campo}>
            <span style={styles.label}>Descripción</span>
            <textarea
              style={styles.textarea}
              rows={filasDescripcion}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Describe brevemente el contenido"
            />
          </label>
        )}

        <div style={styles.campo}>
          <span style={styles.label}>Archivo{accept === '.pdf' ? ' (PDF)' : ' (PDF o imagen)'}</span>
          <label style={styles.dropArea}>
            <Upload size={20} color="#0B662A" />
            <span style={styles.dropAreaTexto}>
              {archivo ? archivo.name : valoresIniciales.archivoNombre || 'Seleccionar archivo'}
            </span>
            <input type="file" accept={accept} onChange={handleArchivo} style={{ display: 'none' }} />
          </label>
        </div>

        <button
          style={{ ...styles.btnGuardar, opacity: guardando || incompleto ? 0.5 : 1 }}
          onClick={handleGuardar}
          disabled={guardando || incompleto}
        >
          {guardando ? 'Guardando...' : 'Guardar'}
        </button>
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
    backgroundColor: '#fff', borderRadius: '18px', padding: '28px 32px', width: '460px',
    maxWidth: '92vw', display: 'flex', flexDirection: 'column', gap: '16px',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  tituloModal: { fontSize: '18px', fontWeight: '800', color: '#034123', margin: 0 },
  btnCerrar: {
    border: 'none', background: 'rgba(3,65,35,0.08)', borderRadius: '50%', width: '32px', height: '32px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#034123',
  },
  campo: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '700', color: '#2a4a36' },
  input: {
    border: '1px solid rgba(3,65,35,0.2)', borderRadius: '8px', padding: '10px 12px',
    fontSize: '14px', fontFamily: 'Nunito, sans-serif',
  },
  textarea: {
    border: '1px solid rgba(3,65,35,0.2)', borderRadius: '8px', padding: '10px 12px',
    fontSize: '14px', fontFamily: 'Nunito, sans-serif', resize: 'vertical',
  },
  dropArea: {
    display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px dashed rgba(3,65,35,0.3)',
    borderRadius: '10px', padding: '14px', cursor: 'pointer', fontSize: '13px', color: '#4a6a58',
  },
  dropAreaTexto: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  btnGuardar: {
    backgroundColor: '#0B662A', color: '#fff', border: 'none', borderRadius: '10px', padding: '14px 0',
    fontSize: '15px', fontWeight: '700', fontFamily: 'Nunito, sans-serif', cursor: 'pointer', marginTop: '4px',
  },
};