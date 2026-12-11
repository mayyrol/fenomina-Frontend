import { useState } from 'react';
import { MessageSquare, Plus } from 'lucide-react';
import VisorArchivoModal from './VisorArchivoModal';
import FormularioRecursoModal from './FormularioRecursoModal';
import { foroMock } from '../data/inicioMockData.js';

const ICONOS = { MessageSquare };

const FILTROS = [
  { id: '7dias', label: 'Última 7 días' },
  { id: '30dias', label: 'Último 30 días' },
  { id: '1mes', label: 'Hace 1 mes' },
  { id: 'antiguo', label: 'Más antiguo' },
];

function filtrarPorRango(posts, filtro) {
  const ahora = Date.now();
  const diasDesde = (fecha) => (ahora - new Date(fecha).getTime()) / (1000 * 60 * 60 * 24);

  return posts.filter((post) => {
    const dias = diasDesde(post.fechaPublicacion);
    if (filtro === '7dias') return dias <= 7;
    if (filtro === '30dias') return dias <= 30;
    if (filtro === '1mes') return dias > 30 && dias <= 60;
    return dias > 60; // antiguo
  });
}

function formatearFecha(fechaISO) {
  return new Date(fechaISO).toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
}

export default function ForoSection({ puedeEditar, puedeVer, onAccion }) {
  const [posts, setPosts] = useState(foroMock);
  const [filtro, setFiltro] = useState('7dias');
  const [postEnVisor, setPostEnVisor] = useState(null);
  const [formularioAbierto, setFormularioAbierto] = useState(false);

  const postsFiltrados = filtrarPorRango(posts, filtro);

  const abrirVisor = (post) => {
    if (!puedeVer) return;
    setPostEnVisor(post);
  };

  const guardar = ({ titulo, descripcion, archivo }) => {
    setPosts((prev) => [
      {
        id: Date.now(),
        titulo,
        descripcion,
        icono: 'MessageSquare',
        archivoUrl: archivo ? URL.createObjectURL(archivo) : null,
        archivoNombre: archivo ? archivo.name : null,
        fechaPublicacion: new Date().toISOString(),
      },
      ...prev,
    ]);
    onAccion('exito', 'Publicación creada (simulado, pendiente de integración con backend).');
    setFormularioAbierto(false);
  };

  return (
    <div style={styles.seccion}>
      <span style={styles.pill}>FORO FEN</span>

      <div style={styles.encabezado}>
        <p style={styles.titulo}>Échales un vistazo a las publicaciones más recientes de Foro FEN</p>
        {puedeEditar && (
          <button style={styles.btnAgregar} onClick={() => setFormularioAbierto(true)} aria-label="Nueva publicación">
            <Plus size={18} color="#fff" />
          </button>
        )}
      </div>

      <div style={styles.tabs}>
        {FILTROS.map((f) => (
          <button
            key={f.id}
            style={{ ...styles.tab, ...(filtro === f.id ? styles.tabActivo : {}) }}
            onClick={() => setFiltro(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        {postsFiltrados.length === 0 && (
          <p style={styles.sinResultados}>No hay publicaciones en este rango de fechas.</p>
        )}
        {postsFiltrados.map((post) => {
          const Icono = ICONOS[post.icono] || MessageSquare;
          return (
            <div
              key={post.id}
              style={{ ...styles.card, cursor: puedeVer ? 'pointer' : 'default' }}
              onClick={() => abrirVisor(post)}
            >
              <p style={styles.cardFecha}>PUBLICADO · {formatearFecha(post.fechaPublicacion)}</p>
              <Icono size={36} color="#0B662A" />
              <p style={styles.cardTitulo}>{post.titulo}</p>
              <p style={styles.cardDesc}>{post.descripcion}</p>
            </div>
          );
        })}
      </div>

      <VisorArchivoModal
        visible={!!postEnVisor}
        onClose={() => setPostEnVisor(null)}
        titulo={postEnVisor?.titulo}
        descripcion={postEnVisor?.descripcion}
        fecha={postEnVisor ? formatearFecha(postEnVisor.fechaPublicacion) : null}
        archivoUrl={postEnVisor?.archivoUrl}
        archivoNombre={postEnVisor?.archivoNombre}
      />

      <FormularioRecursoModal
        visible={formularioAbierto}
        onClose={() => setFormularioAbierto(false)}
        onGuardar={guardar}
        tituloModal="Nueva publicación de Foro FEN"
        valoresIniciales={{ titulo: '', descripcion: '', archivoNombre: null }}
      />
    </div>
  );
}

const styles = {
  seccion: {
    position: 'relative', backgroundColor: 'rgba(11,102,42,0.07)', borderRadius: '24px',
    padding: '40px 40px 28px',
  },
  pill: {
    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
    backgroundColor: '#034123', color: '#fff', fontSize: '11px', fontWeight: '800',
    padding: '6px 18px', borderRadius: '999px', letterSpacing: '0.5px',
  },
  encabezado: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', marginBottom: '20px', marginTop: '10px' },
  titulo: { fontSize: '18px', color: '#1a3a28', textAlign: 'center', maxWidth: '560px', margin: 0 },
  btnAgregar: {
    width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0B662A', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
  },
  tabs: { display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' },
  tab: {
    border: '1px solid rgba(3,65,35,0.2)', backgroundColor: '#fff', borderRadius: '999px', padding: '8px 16px',
    fontSize: '12px', fontWeight: '700', color: '#2a4a36', cursor: 'pointer', fontFamily: 'Nunito, sans-serif',
  },
  tabActivo: { backgroundColor: '#034123', color: '#fff', borderColor: '#034123' },
  grid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxHeight: '560px', overflowY: 'auto', paddingRight: '6px',
  },
  sinResultados: { gridColumn: '1 / -1', textAlign: 'center', color: '#6a8a78', fontSize: '13px' },
  card: {
    backgroundColor: '#fff', borderRadius: '14px', padding: '18px', display: 'flex', flexDirection: 'column',
    gap: '8px', boxShadow: '0 4px 16px rgba(3,65,35,0.08)',
  },
  cardFecha: { fontSize: '10px', fontWeight: '800', color: '#0B662A', letterSpacing: '0.5px', margin: 0, textTransform: 'uppercase' },
  cardTitulo: { fontSize: '14px', fontWeight: '800', color: '#034123', margin: 0, lineHeight: 1.4 },
  cardDesc: { fontSize: '12px', color: '#6a8a78', margin: 0, lineHeight: 1.5 },
};