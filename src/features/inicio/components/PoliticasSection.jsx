import { useState } from 'react';
import { ScrollText, ShieldCheck, Plus } from 'lucide-react';
import CarruselCards from './CarruselCards';
import VisorArchivoModal from './VisorArchivoModal';
import FormularioRecursoModal from './FormularioRecursoModal';
import { politicasMock } from '../data/inicioMockData.js';

const ICONOS = { ScrollText, ShieldCheck };

export default function PoliticasSection({ puedeEditar, puedeVer, onAccion }) {
  const [items, setItems] = useState(politicasMock);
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
      onAccion('exito', 'Política actualizada (simulado, pendiente de integración con backend).');
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          tipo: 'PERSONALIZADA',
          titulo,
          descripcion,
          icono: 'ScrollText',
          archivoUrl: archivoUrl || null,
          archivoNombre: archivo ? archivo.name : null,
          fechaActualizacion: new Date().toISOString(),
        },
      ]);
      onAccion('exito', 'Nueva política creada (simulado, pendiente de integración con backend).');
    }
    setFormulario(null);
  };

  const cardsConAgregar = puedeEditar ? [...items, { id: 'agregar', tipo: 'agregar' }] : items;

  return (
    <div style={styles.seccion}>
      <div style={styles.blobDecorativo} />

      <div style={styles.encabezado}>
        <p style={styles.tituloSeccion}>
          Consulta la <strong>Política SG/SST</strong> y el <strong>RIT</strong>
        </p>
      </div>

      <CarruselCards
        items={cardsConAgregar}
        visibleCount={2}
        arrowsPosition="right"
        renderCard={(item) => {
          if (item.tipo === 'agregar') {
            return (
              <button key={item.id} style={styles.cardAgregar} onClick={abrirCrear}>
                <div style={styles.iconoAgregarCirculo}><Plus size={22} color="#0B662A" /></div>
                <p style={styles.cardAgregarTitulo}>AGREGAR DOCUMENTO</p>
                <p style={styles.cardAgregarDesc}>
                  Carga el título y el archivo del documento que deseas agregar en este espacio.
                </p>
              </button>
            );
          }

          const Icono = ICONOS[item.icono] || ScrollText;

          return (
            <div
              key={item.id}
              style={{ ...styles.card, cursor: puedeVer ? 'pointer' : 'default' }}
              onClick={() => abrirVisor(item)}
            >
              <Icono size={40} color="#0B662A" />
              <div>
                <p style={styles.cardTitulo}>{item.titulo}</p>
                <p style={styles.cardDesc}>{item.descripcion}</p>
              </div>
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
        tituloModal={formulario?.modo === 'editar' ? 'Editar documento' : 'Agregar documento'}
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
    position: 'relative', backgroundColor: '#fff', borderRadius: '24px',
    padding: '36px 40px', overflow: 'hidden', boxShadow: '0 6px 24px rgba(3,65,35,0.08)',
  },
  blobDecorativo: {
    position: 'absolute', top: '-60px', left: '-80px', width: '260px', height: '260px',
    borderRadius: '50%', backgroundColor: 'rgba(11,102,42,0.07)',
  },
  encabezado: { position: 'relative', textAlign: 'center', marginBottom: '28px' },
  tituloSeccion: { fontSize: '22px', color: '#1a3a28', margin: 0 },
  card: {
    position: 'relative', flex: 1, backgroundColor: 'rgba(11,102,42,0.05)', borderRadius: '16px', padding: '24px',
    display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '170px',
  },
  cardTitulo: { fontSize: '13px', fontWeight: '800', color: '#034123', textTransform: 'uppercase', margin: 0 },
  cardDesc: { fontSize: '12px', color: '#6a8a78', lineHeight: 1.5, marginTop: '6px' },
  btnEditar: {
    backgroundColor: '#034123', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 0',
    fontSize: '13px', fontWeight: '700', fontFamily: 'Nunito, sans-serif', cursor: 'pointer', marginTop: 'auto',
  },
  cardAgregar: {
    flex: 1, backgroundColor: '#fff', borderRadius: '16px', padding: '22px', border: '1.5px dashed rgba(11,102,42,0.35)',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px',
    cursor: 'pointer', minHeight: '170px', textAlign: 'center',
  },
  iconoAgregarCirculo: {
    width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(11,102,42,0.12)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  cardAgregarTitulo: { fontSize: '13px', fontWeight: '800', color: '#034123', margin: 0 },
  cardAgregarDesc: { fontSize: '12px', color: '#6a8a78', margin: 0, lineHeight: 1.4 },
};