import { useState, useEffect } from 'react';
import { foroService, mensajeError } from '../../../services/inicioService';
import { MessageSquare, Plus } from 'lucide-react';
import VisorArchivoModal from './VisorArchivoModal';
import FormularioRecursoModal from './FormularioRecursoModal';
import MenuTarjeta from './MenuTarjeta';
import ConfirmarEliminacionModal from './ConfirmarEliminacionModal';
import NoticiaForoModal from './NoticiaForoModal';

const archivos = import.meta.glob('../../../assets/foro_ilustracion.{png,svg}', {
  eager: true,
  import: 'default',
});
const ilustracion = Object.values(archivos)[0];

const FILTROS = [
  { id: '7dias', label: 'Últimos 7 días' },
  { id: '15dias', label: 'Últimos 15 días' },
  { id: '1mes', label: 'Hace 1 mes' },
  { id: 'antiguo', label: 'Más antiguos' },
];

function formatearFecha(fechaISO) {
  const fecha = new Date(fechaISO);
  const mes = fecha.toLocaleDateString('es-CO', { month: 'long' });
  return `${mes} ${fecha.getDate()}, ${fecha.getFullYear()}`;
}

export default function ForoSection({ puedeEditar, puedeVer, onAccion }) {
  const [posts, setPosts] = useState([]);
  const [filtro, setFiltro] = useState('7dias');
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [recarga, setRecarga] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [postEnVisor, setPostEnVisor] = useState(null);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [archivoEnVisor, setArchivoEnVisor] = useState(null);

  useEffect(() => {
    let cancelado = false;
    setCargando(true);

    foroService.listar(filtro, pagina)
      .then(({ data }) => {
        if (cancelado) return;
        setPosts((prev) => (pagina === 0 ? data.content : [...prev, ...data.content]));
        setTotalPaginas(data.totalPages ?? data.page?.totalPages ?? 0);
      })
      .catch((error) => {
        if (!cancelado) onAccion('error', mensajeError(error, 'No se pudieron cargar las publicaciones.'));
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => { cancelado = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtro, pagina, recarga]);

  const cambiarFiltro = (id) => {
    if (id === filtro) return;
    setPosts([]);
    setPagina(0);
    setFiltro(id);
  };

  const abrirVisor = (post) => {
    if (puedeVer) setPostEnVisor(post);
  };

  const guardar = async (datos) => {
    try {
      await foroService.crear(datos);
      setFormularioAbierto(false);
      setFiltro('7dias');
      setPagina(0);
      setRecarga((n) => n + 1);
      onAccion('exito', 'Publicación creada.');
    } catch (error) {
      onAccion('error', mensajeError(error, 'No se pudo publicar.'));
    }
  };

  const [postAEliminar, setPostAEliminar] = useState(null);

  const recargar = () => {
    setPosts([]);
    setPagina(0);
    setRecarga((n) => n + 1);
  };

  const confirmarEliminacion = async () => {
    try {
      await foroService.eliminar(postAEliminar.id);
      onAccion('exito', 'Publicación eliminada.');
      recargar();
    } catch (error) {
      if (error.response?.status === 404) recargar();
      onAccion('error', mensajeError(error, 'No se pudo eliminar.'));
    }
    setPostAEliminar(null);
  };

    return (
      <div style={styles.seccion}>
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" style={styles.ondas} aria-hidden="true">
          <path d="M0 0 H300 C260 60 180 40 140 110 C100 170 40 150 0 190 Z" fill="#fff" opacity="0.45" />
          <path d="M1000 0 H700 C740 60 820 40 860 110 C900 170 960 150 1000 190 Z" fill="#fff" opacity="0.45" />
        </svg>

        <div style={styles.interior}>
          <span style={styles.pill}>FORO FEN</span>
          <h2 style={styles.titulo}>
            Échales un vistazo a las publicaciones<br />más recientes de Foro FEN
          </h2>

          <div style={styles.tabs}>
            {puedeEditar && (
              <button style={styles.btnAgregar} onClick={() => setFormularioAbierto(true)} aria-label="Nueva publicación">
                <Plus size={20} color="#0F5A1F" />
              </button>
            )}
            {FILTROS.map((f) => (
              <button
                key={f.id}
                style={{ ...styles.tab, ...(filtro === f.id ? styles.tabActivo : {}) }}
                onClick={() => cambiarFiltro(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div style={styles.zonaTarjetas}>
            <svg viewBox="0 0 520 520" style={styles.circulo} aria-hidden="true">
              <circle cx="260" cy="260" r="259" fill="#E4F6E8" stroke="#17200F" strokeWidth="1.2" strokeDasharray="2 5" />
            </svg>

            <div style={styles.grid}>
              {posts.length === 0 && (
                <p style={styles.sinResultados}>
                  {cargando ? 'Cargando...' : 'No hay publicaciones en este rango de fechas.'}
                </p>
              )}
              {posts.map((post) => (
                <div
                  key={post.id}
                  style={{ ...styles.card, cursor: puedeVer ? 'pointer' : 'default' }}
                  onClick={() => abrirVisor(post)}
                >
                  {puedeEditar && <MenuTarjeta onEliminar={() => setPostAEliminar(post)} />}
                  <p style={styles.cardFecha}>
                    <span>PUBLICADO</span>
                    <span>•</span>
                    <span>{formatearFecha(post.fechaPublicacion)}</span>
                  </p>
                  <div style={styles.cardImagen}>
                    {ilustracion
                      ? <img src={ilustracion} alt="" style={styles.imagen} />
                      : <MessageSquare size={44} color="#2E9E4F" strokeWidth={1.4} />}
                  </div>
                  <p style={styles.cardTitulo}>{post.titulo}</p>
                  {post.descripcion && <p style={styles.cardDesc}>{post.descripcion}</p>}
                  <p style={styles.leerMas}>Leer más →</p>
                </div>
              ))}
              {pagina + 1 < totalPaginas && (
                <button
                  style={{ ...styles.tab, gridColumn: '1 / -1', justifySelf: 'center' }}
                  onClick={() => setPagina(pagina + 1)}
                  disabled={cargando}
                >
                  Ver más
                </button>
              )}
            </div>
          </div>
        </div>

        <ConfirmarEliminacionModal
          item={postAEliminar}
          onCancelar={() => setPostAEliminar(null)}
          onConfirmar={confirmarEliminacion}
        />

        <NoticiaForoModal
          post={postEnVisor}
          fecha={postEnVisor ? formatearFecha(postEnVisor.fechaPublicacion) : null}
          onClose={() => setPostEnVisor(null)}
          onVerArchivo={setArchivoEnVisor}
        />

        <VisorArchivoModal
          visible={!!archivoEnVisor}
          onClose={() => setArchivoEnVisor(null)}
          titulo={archivoEnVisor?.titulo}
          fecha={archivoEnVisor ? formatearFecha(archivoEnVisor.fechaPublicacion) : null}
          archivoUrl={archivoEnVisor?.archivoUrl}
          archivoNombre={archivoEnVisor?.archivoNombre}
        />

        <FormularioRecursoModal
          visible={formularioAbierto}
          maxTitulo={200}
          onClose={() => setFormularioAbierto(false)}
          onGuardar={guardar}
          tituloModal="Nueva publicación de Foro FEN"
          valoresIniciales={{ titulo: '', descripcion: '', archivoNombre: null }}
          filasDescripcion={9}
        />
      </div>
    );
  }

  const styles = {
    seccion: {
      position: 'relative', overflow: 'hidden', borderRadius: '16px', padding: '28px 24px 56px',
      background: 'linear-gradient(180deg, #DDF5E3 0%, #F1FAF3 30%, #F1FAF3 88%, #DDF8E1 100%)',
      fontFamily: "'Hind', sans-serif",
    },
    ondas: { position: 'absolute', top: 0, left: 0, width: '100%', height: '260px', pointerEvents: 'none' },
    interior: {
      position: 'relative', maxWidth: '780px', margin: '0 auto',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    },
    pill: {
      backgroundColor: '#0F6B2B', color: '#fff', fontSize: '11px', letterSpacing: '0.8px',
      padding: '4px 20px', borderRadius: '999px', marginBottom: '20px',
    },
    titulo: { textAlign: 'center', fontSize: '34px', fontWeight: 300, lineHeight: 1.15, color: '#17200F', margin: '0 0 28px' },
    tabs: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '18px', flexWrap: 'wrap', marginBottom: '28px' },
    btnAgregar: {
      width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#96CCA8', border: 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
    },
    tab: {
      border: 'none', backgroundColor: '#fff', borderRadius: '6px', padding: '8px 18px', fontSize: '13px',
      color: '#17200F', cursor: 'pointer', fontFamily: "'Hind', sans-serif",
      boxShadow: '0 2px 8px rgba(23,32,15,0.07)',
    },
    tabActivo: { backgroundColor: '#0F6B2B', color: '#fff' },
    zonaTarjetas: { position: 'relative', width: '100%' },
    circulo: { position: 'absolute', left: '-260px', top: '30%', width: '520px', height: '520px', pointerEvents: 'none' },
    grid: {
      position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '24px',
      maxHeight: '960px', overflowY: 'auto', padding: '4px 20px 12px 4px',
      scrollbarWidth: 'thin', scrollbarColor: '#137A33 transparent',
    },
    sinResultados: { gridColumn: '1 / -1', textAlign: 'center', color: '#5F5B6E', fontSize: '15px', padding: '32px 0' },
    card: {
      backgroundColor: '#fff', borderRadius: '8px', padding: '18px 16px', minWidth: 0,
      boxShadow: '0 6px 18px rgba(23,32,15,0.08)', display: 'flex', flexDirection: 'column', position: 'relative',
    },
    cardFecha: {
      display: 'flex', gap: '10px', margin: '0 0 14px', fontSize: '11px', fontWeight: 700,
      letterSpacing: '0.5px', textTransform: 'uppercase', color: '#17200F',
    },
    cardImagen: {
      height: '110px', backgroundColor: '#F6F8F7', borderRadius: '4px', marginBottom: '14px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    imagen: { maxHeight: '86px', maxWidth: '80%', objectFit: 'contain' },
    cardTitulo: {
      fontSize: '18px', fontWeight: 700, color: '#17200F', lineHeight: 1.3, margin: '0 0 8px',
      overflowWrap: 'anywhere', display: '-webkit-box', WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical', overflow: 'hidden',
    },
    cardDesc: {
      fontSize: '14px', color: '#5F5B6E', lineHeight: 1.5, margin: '0 0 10px',
      overflowWrap: 'anywhere', display: '-webkit-box', WebkitLineClamp: 4,
      WebkitBoxOrient: 'vertical', overflow: 'hidden',
    },
    leerMas: { marginTop: 'auto', fontSize: '13px', fontWeight: 600, color: '#0F6B2B' },
  };