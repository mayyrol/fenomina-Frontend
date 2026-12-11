import { useState } from 'react';
import { PartyPopper, Star, Eye } from 'lucide-react';
import VisorArchivoModal from './VisorArchivoModal';
import FormularioRecursoModal from './FormularioRecursoModal';

export default function CumpleanosSection({ puedeEditar, puedeVer, onAccion }) {
  const [archivo, setArchivo] = useState({ archivoUrl: null, archivoNombre: null, fechaActualizacion: null });
  const [visorAbierto, setVisorAbierto] = useState(false);
  const [formularioAbierto, setFormularioAbierto] = useState(false);

  const abrirVisor = () => {
    if (!puedeVer) return;
    setVisorAbierto(true);
  };

  const guardar = ({ archivo: nuevoArchivo }) => {
    if (!nuevoArchivo) {
      setFormularioAbierto(false);
      return;
    }
    setArchivo({
      archivoUrl: URL.createObjectURL(nuevoArchivo),
      archivoNombre: nuevoArchivo.name,
      fechaActualizacion: new Date().toISOString(),
    });
    onAccion('exito', 'Calendario de cumpleaños actualizado (simulado, pendiente de integración con backend).');
    setFormularioAbierto(false);
  };

  return (
    <div style={styles.seccion}>
      <div style={styles.textoContenedor}>
        <div style={styles.badge}><Star size={16} color="#1a3a28" fill="#1a3a28" /></div>
        <h2 style={styles.titulo}>
          Cumpleaños <span style={styles.tituloVerde}>Función</span>
        </h2>
        <p style={styles.descripcion}>
          Revisa el calendario de fechas de Cumpleaños Función si quieres recordar o confirmar cuándo cumplen
          tus compañeros. ¡No olvides felicitarlos en su día!
        </p>
        {puedeEditar && (
          <button style={styles.btnSubir} onClick={() => setFormularioAbierto(true)}>
            Subir archivo
          </button>
        )}
      </div>

      <div style={styles.ilustracionContenedor}>
        <PartyPopper size={110} color="#0B662A" strokeWidth={1.5} />
        {puedeVer && (
          <button style={styles.botonVer} onClick={abrirVisor} aria-label="Ver calendario de cumpleaños">
            <Eye size={18} color="#fff" />
          </button>
        )}
      </div>

      <VisorArchivoModal
        visible={visorAbierto}
        onClose={() => setVisorAbierto(false)}
        titulo="Calendario de Cumpleaños Función"
        descripcion="Consulta las fechas de cumpleaños de tus compañeros."
        fecha={archivo.fechaActualizacion ? new Date(archivo.fechaActualizacion).toLocaleDateString('es-CO') : null}
        archivoUrl={archivo.archivoUrl}
        archivoNombre={archivo.archivoNombre}
      />

      <FormularioRecursoModal
        visible={formularioAbierto}
        onClose={() => setFormularioAbierto(false)}
        onGuardar={guardar}
        tituloModal="Subir calendario de cumpleaños"
        mostrarTitulo={false}
        mostrarDescripcion={false}
        accept=".pdf"
        valoresIniciales={{ archivoNombre: archivo.archivoNombre }}
      />
    </div>
  );
}

const styles = {
  seccion: {
    position: 'relative', background: 'linear-gradient(135deg, #fef3c7 0%, rgba(11,102,42,0.12) 100%)',
    borderRadius: '24px', padding: '36px 44px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', gap: '24px', overflow: 'hidden',
  },
  textoContenedor: { flex: 1, maxWidth: '60%' },
  badge: {
    width: '34px', height: '34px', borderRadius: '50%', backgroundColor: '#fbbf24',
    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px',
  },
  titulo: { fontSize: '26px', fontWeight: '800', color: '#1a3a28', margin: '0 0 12px' },
  tituloVerde: { color: '#0B662A' },
  descripcion: { fontSize: '14px', color: '#2a4a36', lineHeight: 1.7, marginBottom: '20px' },
  btnSubir: {
    backgroundColor: '#0B662A', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px 24px',
    fontSize: '13px', fontWeight: '700', fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
  },
  ilustracionContenedor: { position: 'relative', flex: '0 0 auto' },
  botonVer: {
    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
    width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#034123', border: '3px solid #fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
  },
};