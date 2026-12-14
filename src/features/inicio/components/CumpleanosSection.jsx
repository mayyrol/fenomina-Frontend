import { useState, useEffect } from 'react';
import { cumpleanosService, mensajeError } from '../../../services/inicioService';
import { PartyPopper, Eye } from 'lucide-react';
import VisorArchivoModal from './VisorArchivoModal';
import FormularioRecursoModal from './FormularioRecursoModal';

const archivos = import.meta.glob('../../../assets/cumpleanos_ilustracion.{png,svg}', {
  eager: true,
  import: 'default',
});
const ilustracion = Object.values(archivos)[0];

// [x, y, rotación]
const CONFETI = [
  [18, 28, 20], [62, 40, -30], [105, 8, 45], [150, 38, 10], [214, 9, -20], [225, 40, 60],
  [292, 41, -45], [348, 15, 25], [420, 38, -15], [90, 68, 35], [12, 102, -25], [160, 105, 50],
  [270, 68, -35], [355, 66, 15], [440, 70, 40], [45, 172, 30], [130, 155, -50], [282, 182, 55],
];
const SERPENTINAS = [
  [45, 12, 0], [128, 55, 60], [255, 17, -30], [395, 10, 20], [36, 65, 80], [420, 66, -60],
  [155, 148, 10], [8, 205, -15], [275, 150, 40],
];

export default function CumpleanosSection({ puedeEditar, puedeVer, onAccion }) {
  const [archivo, setArchivo] = useState({ archivoUrl: null, archivoNombre: null, fechaActualizacion: null });
  const [visorAbierto, setVisorAbierto] = useState(false);
  const [formularioAbierto, setFormularioAbierto] = useState(false);

  useEffect(() => {
    cumpleanosService.obtener()
      .then(({ data }) => setArchivo(data))
      .catch((error) => onAccion('error', mensajeError(error, 'No se pudo cargar el calendario.')));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const abrirVisor = () => {
    if (puedeVer) setVisorAbierto(true);
  };

  const guardar = async ({ archivo: nuevoArchivo }) => {
    try {
      const { data } = await cumpleanosService.guardar(nuevoArchivo);
      setArchivo(data);
      setFormularioAbierto(false);
      onAccion('exito', 'Calendario de cumpleaños actualizado.');
    } catch (error) {
      onAccion('error', mensajeError(error, 'No se pudo subir el archivo.'));
    }
  };

    return (
      <div style={styles.seccion}>
        <svg style={styles.confeti} aria-hidden="true">
          {CONFETI.map(([x, y, r], i) => (
            <svg key={`c${i}`} x={`${x / 4.6}%`} y={`${y / 3.1}%`} overflow="visible">
              <rect width="13" height="6" rx="2"
                fill={i % 3 === 0 ? '#6FD08C' : '#17B85A'} transform={`rotate(${r})`} />
            </svg>
          ))}
          {SERPENTINAS.map(([x, y, r], i) => (
            <svg key={`s${i}`} x={`${x / 4.6}%`} y={`${y / 3.1}%`} overflow="visible">
              <path d="M0 6 C4 -2 12 0 9 6 C6 11 3 3 10 2 C15 1 18 4 22 2"
                fill="none" stroke="#17B85A" strokeWidth="1" transform={`rotate(${r}) scale(2)`} />
            </svg>
          ))}
        </svg>

        <div style={styles.texto}>
          <h2 style={styles.titulo}>
            Cumpleaños <span style={styles.tituloVerde}>Función</span>
          </h2>
          <p style={styles.descripcion}>
            Revisa el calendario de fechas de Cumpleaños Función si quieres recordar o confirmar cuándo
            cumplen tus compañeros. ¡No olvides felicitarlos en su día!
          </p>
          {puedeEditar && (
            <button style={styles.btnSubir} onClick={() => setFormularioAbierto(true)}>
              Subir archivo
            </button>
          )}
        </div>

        <div style={styles.figura}>
          {ilustracion
            ? <img src={ilustracion} alt="Celebración de cumpleaños" style={styles.imagen} />
            : <PartyPopper size={200} color="#2E9E4F" strokeWidth={1.3} />}
          {puedeVer && (
            <button
              style={{ ...styles.botonVer, ...(ilustracion ? styles.botonSobreImagen : {}) }}
              onClick={abrirVisor}
              title="Ver calendario de cumpleaños"
              aria-label="Ver calendario de cumpleaños"
            >
              {!ilustracion && <Eye size={20} color="#fff" />}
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
          requiereArchivo
        />
      </div>
    );
  }

  const styles = {
    seccion: {
      position: 'relative', width: '100%', minHeight: '380px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', gap: '24px',
      padding: '24px 40px 16px', borderRadius: '44px', overflow: 'hidden',
      background: 'linear-gradient(180deg, #FFF9AA 0%, #FFF9AA 25%, #F8F9FD 65%)',
      fontFamily: "'Hind', sans-serif",
    },
    confeti: { position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' },
    texto: { position: 'relative', flex: '0 1 900px' },
    titulo: { fontSize: '50px', fontWeight: 700, color: '#17200F', lineHeight: 1.1, margin: '0 0 18px' },
    tituloVerde: { color: '#2E9E4F' },
    descripcion: { fontSize: '16px', color: '#17200F', lineHeight: 1.5, margin: '0 0 24px' },
    btnSubir: {
      width: '210px', height: '36px', marginLeft: '36px', border: 'none', borderRadius: '6px',
      background: 'linear-gradient(90deg, #0F5A1F 0%, #22B04A 100%)', color: '#fff',
      fontSize: '13.5px', fontFamily: "'Hind', sans-serif", cursor: 'pointer',
    },
    figura: { position: 'relative', flex: '0 0 auto' },
    imagen: { width: '360px', maxWidth: '100%', display: 'block' },
    botonVer: {
      position: 'absolute', top: '46%', left: '49%', transform: 'translate(-50%, -50%)',
      width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#034123', border: '3px solid #fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
    },
    botonSobreImagen: { backgroundColor: 'transparent', border: 'none', width: '70px', height: '70px' },
  };