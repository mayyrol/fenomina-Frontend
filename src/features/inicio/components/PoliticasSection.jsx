import { useState } from 'react';
import { Monitor, CodeXml, Smartphone, FileText, Plus } from 'lucide-react';
import CarruselCards from './CarruselCards';
import VisorArchivoModal from './VisorArchivoModal';
import FormularioRecursoModal from './FormularioRecursoModal';
import { politicasMock } from '../data/inicioMockData.js';

const COLORES_ICONO = { RIT: '#FFEFD6', SGSST: '#D6ECFF' };

function IconoPolitica({ tipo }) {
  return (
    <div style={{ ...styles.iconoCaja, backgroundColor: COLORES_ICONO[tipo] || '#DDEFE3' }}>
      {tipo === 'RIT' && (
        <>
          <Monitor size={24} strokeWidth={1.4} />
          <CodeXml size={10} strokeWidth={1.8} style={styles.iconoCodigo} />
        </>
      )}
      {tipo === 'SGSST' && <Smartphone size={22} strokeWidth={1.4} />}
      {tipo !== 'RIT' && tipo !== 'SGSST' && <FileText size={22} strokeWidth={1.4} />}
    </div>
  );
}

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
      <div style={styles.contorno}>
        <div style={styles.seccion}>
          <svg style={styles.circuloPunteado} viewBox="0 0 380 380" aria-hidden="true">
            <circle cx="190" cy="190" r="189" fill="none" stroke="#9AA59E" strokeWidth="1.2" strokeDasharray="2 5" />
          </svg>

          <div style={styles.interior}>
            <h2 style={styles.titulo}>
              Consulta<br />
              la{' '}
              <span style={styles.resaltado}>
                Política
                <span style={styles.barraResaltado} />
              </span>{' '}
              <strong style={styles.negrita}>SG/SST</strong> y el <strong style={styles.negrita}>RIT</strong>
            </h2>

            <CarruselCards
              items={cardsConAgregar}
              visibleCount={2}
              arrowsPosition="right"
              renderCard={(item) => {
                if (item.tipo === 'agregar') {
                  return (
                    <div key={item.id} style={styles.columna}>
                      <button style={{ ...styles.card, ...styles.cardAgregar }} onClick={abrirCrear}>
                        <div style={{ ...styles.iconoCaja, backgroundColor: '#96CCA8', color: '#0B4A22' }}>
                          <Plus size={20} strokeWidth={1.8} />
                        </div>
                        <p style={{ ...styles.cardTitulo, color: '#14602C' }}>AGREGAR DOCUMENTO</p>
                        <p style={styles.cardDesc}>
                          Carga el título y el archivo del documento que deseas agregar en este espacio.
                        </p>
                      </button>
                    </div>
                  );
                }

                return (
                  <div key={item.id} style={styles.columna}>
                    <div
                      style={{ ...styles.card, cursor: puedeVer ? 'pointer' : 'default' }}
                      onClick={() => abrirVisor(item)}
                    >
                      <IconoPolitica tipo={item.tipo} />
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
          </div>
        </div>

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
    contorno: { overflowX: 'clip', fontFamily: "'Hind', sans-serif" },
    seccion: {
      position: 'relative', backgroundColor: '#E2F2E9', borderTopLeftRadius: '320px', marginLeft: '12%',
    },
    circuloPunteado: {
      position: 'absolute', left: '-85px', top: '144px', width: '380px', height: '380px', pointerEvents: 'none',
    },
    interior: { position: 'relative', width: 'max-content', margin: '0 auto', padding: '70px 24px 24px' },
    titulo: {
      textAlign: 'center', fontSize: '38px', fontWeight: 300, lineHeight: 1.05,
      color: '#17200F', margin: '0 0 64px',
    },
    negrita: { fontWeight: 700 },
    resaltado: { position: 'relative', display: 'inline-block', zIndex: 0 },
    barraResaltado: {
      position: 'absolute', left: 0, right: 0, bottom: '0.05em', height: '0.2em',
      backgroundColor: '#FFF9AA', zIndex: -1,
    },
    columna: { position: 'relative', zIndex: 1, width: '245px', display: 'flex', flexDirection: 'column' },
    card: {
      backgroundColor: '#fff', borderRadius: '10px', padding: '16px', height: '235px',
      border: '1px solid transparent', boxShadow: '0 4px 14px rgba(23,32,15,0.07)',
      display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left',
      overflow: 'hidden', fontFamily: "'Hind', sans-serif",
    },
    cardAgregar: { border: '1px solid #14602C', boxShadow: 'none', cursor: 'pointer', width: '100%' },
    iconoCaja: {
      position: 'relative', width: '42px', height: '40px', borderRadius: '8px', color: '#3B3350',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    },
    iconoCodigo: { position: 'absolute', top: '13px' },
    cardTitulo: {
      fontSize: '14px', fontWeight: 700, letterSpacing: '0.6px', textTransform: 'uppercase',
      color: '#2E1A3B', margin: '12px 0 6px',
    },
    cardDesc: { fontSize: '14px', fontWeight: 400, color: '#4F4B5E', lineHeight: 1.4, margin: 0 },
    btnEditar: {
      margin: '14px 5px 0', height: '34px', border: 'none', borderRadius: '6px', cursor: 'pointer',
      background: 'linear-gradient(90deg, #0F5A1F 0%, #22B04A 100%)', color: '#fff',
      fontSize: '13.5px', fontFamily: "'Hind', sans-serif",
    },
  };