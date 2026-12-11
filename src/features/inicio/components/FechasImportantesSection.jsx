import { useState } from 'react';
import { Landmark, FileText, Plus } from 'lucide-react';
import CarruselCards from './CarruselCards';
import VisorArchivoModal from './VisorArchivoModal';
import FormularioRecursoModal from './FormularioRecursoModal';
import { fechasImportantesMock } from '../data/inicioMockData.js';

const ICONOS = { Landmark, FileText };

export default function FechasImportantesSection({ puedeEditar, puedeVer, onAccion }) {
  const [items, setItems] = useState(fechasImportantesMock);
  const [itemEnVisor, setItemEnVisor] = useState(null);
  const [formulario, setFormulario] = useState(null); // { modo: 'crear' | 'editar', item? }

  const abrirVisor = (item) => {
    if (!puedeVer) return;
    setItemEnVisor(item);
  };

  const abrirEditar = (item, e) => {
    e.stopPropagation();
    setFormulario({ modo: 'editar', item });
  };

  const abrirCrear = () => setFormulario({ modo: 'crear' });

  const guardar = ({ titulo, descripcion, archivo }) => {
    const archivoUrl = archivo ? URL.createObjectURL(archivo) : undefined;

    if (formulario.modo === 'editar') {
      setItems((prev) => prev.map((it) => (
        it.id === formulario.item.id
          ? {
              ...it,
              titulo,
              descripcion,
              archivoUrl: archivoUrl || it.archivoUrl,
              archivoNombre: archivo ? archivo.name : it.archivoNombre,
              fechaActualizacion: new Date().toISOString(),
            }
          : it
      )));
      onAccion('exito', 'Fecha actualizada (simulado, pendiente de integración con backend).');
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          tipo: 'PERSONALIZADA',
          titulo,
          descripcion,
          icono: 'FileText',
          archivoUrl: archivoUrl || null,
          archivoNombre: archivo ? archivo.name : null,
          fechaActualizacion: new Date().toISOString(),
        },
      ]);
      onAccion('exito', 'Nueva fecha creada (simulado, pendiente de integración con backend).');
    }
    setFormulario(null);
  };

  const cardsConAgregar = puedeEditar ? [...items, { id: 'agregar', tipo: 'agregar' }] : items;

  return (
    <div style={styles.seccion}>
      <div style={styles.circuloDecorativo1} />
      <div style={styles.circuloDecorativo2} />

      <div style={styles.encabezado}>
        <p style={styles.tituloSeccion}>
          Consulta <strong>Fechas</strong> Importantes
        </p>
      </div>

      <CarruselCards
        items={cardsConAgregar}
        visibleCount={3}
        arrowsPosition="below"
        renderCard={(item) => {
          if (item.tipo === 'agregar') {
            return (
              <button key={item.id} style={styles.cardAgregar} onClick={abrirCrear}>
                <div style={styles.iconoAgregarCirculo}><Plus size={22} color="#0B662A" /></div>
                <p style={styles.cardAgregarTitulo}>SUBIR NUEVA FECHA</p>
                <p style={styles.cardAgregarDesc}>
                  Carga el asunto y el archivo que deseas agregar en este espacio.
                </p>
              </button>
            );
          }

          const Icono = ICONOS[item.icono] || FileText;

          return (
            <div
              key={item.id}
              style={{ ...styles.card, cursor: puedeVer ? 'pointer' : 'default' }}
              onClick={() => abrirVisor(item)}
            >
              <div>
                <p style={styles.cardTitulo}>{item.titulo}</p>
                <p style={styles.cardDesc}>{item.descripcion}</p>
              </div>
              <Icono size={56} color="#0B662A" style={styles.cardIcono} />
              {puedeEditar && (
                <button style={styles.btnEditar} onClick={(e) => abrirEditar(item, e)}>
                  Editar información
                </button>
              )}
            </div>
          );
        }}
      />

      <VisorArchivoModal
        visible={!!itemEnVisor}
        onClose={() => setItemEnVisor(null)}
        titulo={itemEnVisor?.titulo}
        descripcion={itemEnVisor?.descripcion}
        fecha={itemEnVisor?.fechaActualizacion ? new Date(itemEnVisor.fechaActualizacion).toLocaleDateString('es-CO') : null}
        archivoUrl={itemEnVisor?.archivoUrl}
        archivoNombre={itemEnVisor?.archivoNombre}
      />

      <FormularioRecursoModal
        visible={!!formulario}
        onClose={() => setFormulario(null)}
        onGuardar={guardar}
        tituloModal={formulario?.modo === 'editar' ? 'Editar fecha importante' : 'Subir nueva fecha'}
        valoresIniciales={
          formulario?.modo === 'editar'
            ? { titulo: formulario.item.titulo, descripcion: formulario.item.descripcion, archivoNombre: formulario.item.archivoNombre }
            : { titulo: '', descripcion: '', archivoNombre: null }
        }
      />
    </div>
  );
}

const styles = {
  seccion: {
    position: 'relative', backgroundColor: 'rgba(11,102,42,0.08)', borderRadius: '24px',
    padding: '36px 40px', overflow: 'hidden',
  },
  circuloDecorativo1: {
    position: 'absolute', top: '-40px', left: '-40px', width: '160px', height: '160px',
    borderRadius: '50%', border: '2px dashed rgba(11,102,42,0.25)',
  },
  circuloDecorativo2: {
    position: 'absolute', bottom: '-60px', right: '-20px', width: '220px', height: '220px',
    borderRadius: '50%', border: '2px dashed rgba(11,102,42,0.2)',
  },
  encabezado: { position: 'relative', textAlign: 'center', marginBottom: '28px' },
  tituloSeccion: { fontSize: '22px', color: '#1a3a28', margin: 0 },
  card: {
    position: 'relative', flex: 1, backgroundColor: '#fff', borderRadius: '16px', padding: '22px',
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px',
    boxShadow: '0 6px 20px rgba(3,65,35,0.1)', minHeight: '190px',
  },
  cardTitulo: { fontSize: '13px', fontWeight: '800', color: '#034123', textTransform: 'uppercase', margin: 0 },
  cardDesc: { fontSize: '12px', color: '#6a8a78', lineHeight: 1.5, marginTop: '6px' },
  cardIcono: { alignSelf: 'flex-end', opacity: 0.85 },
  btnEditar: {
    backgroundColor: '#034123', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 0',
    fontSize: '13px', fontWeight: '700', fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
  },
  cardAgregar: {
    flex: 1, backgroundColor: '#fff', borderRadius: '16px', padding: '22px', border: '1.5px dashed rgba(11,102,42,0.35)',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px',
    cursor: 'pointer', minHeight: '190px', textAlign: 'center',
  },
  iconoAgregarCirculo: {
    width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(11,102,42,0.12)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  cardAgregarTitulo: { fontSize: '13px', fontWeight: '800', color: '#034123', margin: 0 },
  cardAgregarDesc: { fontSize: '12px', color: '#6a8a78', margin: 0, lineHeight: 1.4 },
};