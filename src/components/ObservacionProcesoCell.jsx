import { useState } from 'react';
import { MessageSquare, Check } from 'lucide-react';
import payrollService from '../services/payrollService';
import ConfirmarCambiosModal from './ConfirmarCambiosModal';
import MensajeModal from './MensajeModal';
import { ROLES_COMENTAN, ROLES_REVISAN } from '../utils/rolesObservaciones';

const MAX_CARACTERES = 500;

const formatFecha = (iso) => (iso ? iso.slice(0, 16).replace('T', ' ') : '');

export default function ObservacionProcesoCell({ proceso, rol, onActualizado }) {
  const [abierto, setAbierto]               = useState(false);
  const [texto, setTexto]                   = useState('');
  const [guardando, setGuardando]           = useState(false);
  const [confirmarBorrar, setConfirmarBorrar] = useState(false);
  const [mensaje, setMensaje]               = useState(null); // { tipo, texto }

  const enBorrador    = proceso.estadoProcNomina === 'BORRADOR';
  const puedeComentar = ROLES_COMENTAN.includes(rol) && !enBorrador;
  const puedeRevisar  = ROLES_REVISAN.includes(rol);
  const tiene         = !!proceso.comentarioAuditoria;
  const revisado      = tiene && !!proceso.comentarioCheckAt;

  const colorIcono = !tiene ? '#A3A3A3' : revisado ? '#0B662A' : '#E65100';
  const titulo     = !tiene
    ? 'Sin observaciones'
    : revisado ? 'Observación revisada' : 'Observación pendiente de revisión';

  const abrir = () => {
    setTexto(proceso.comentarioAuditoria ?? '');
    setAbierto(true);
  };

  const ejecutar = async (accion, cerrarAlExito = true) => {
    setGuardando(true);
    try {
      const { data } = await accion();
      onActualizado(data);
      if (cerrarAlExito) setAbierto(false);
      setMensaje({ tipo: 'exito', texto: null });
    } catch (err) {
      setMensaje({
        tipo: 'error',
        texto: err.response?.data?.mensaje ?? null,
      });
    } finally {
      setGuardando(false);
    }
  };

  const handleGuardar = () =>
    ejecutar(() => payrollService.comentarProceso(proceso.procesoLiquiId, texto.trim()));

  const handleRevisar = () =>
    ejecutar(() => payrollService.marcarComentarioRevisado(proceso.procesoLiquiId));

  const handleBorrar = async () => {
    setConfirmarBorrar(false);
    await ejecutar(() => payrollService.borrarComentario(proceso.procesoLiquiId));
  };

  const textoSinCambios = texto.trim() === (proceso.comentarioAuditoria ?? '');
  const guardarDeshabilitado = guardando || texto.trim() === '' || textoSinCambios;

  // En Borrador solo tiene sentido mostrarla si ya hay una observación
  if (enBorrador && !tiene) return null;


  return (
    <>
      <button
        style={styles.iconBtn}
        title={titulo}
        onClick={abrir}
      >
        <span style={{ position: 'relative', display: 'inline-flex' }}>
          <MessageSquare size={18} color={colorIcono} />
          {revisado && (
            <span style={styles.badge}>
              <Check size={8} color="#fff" strokeWidth={4} />
            </span>
          )}
        </span>
      </button>

      {abierto && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <p style={styles.titulo}>Observaciones del proceso</p>

            {puedeComentar ? (
              <>
                <textarea
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  maxLength={MAX_CARACTERES}
                  rows={5}
                  placeholder="Escribe la observación..."
                  style={styles.textarea}
                />
                <div style={styles.contador}>{texto.length}/{MAX_CARACTERES}</div>
                <p style={styles.ayuda}>
                  Al guardar, la observación queda pendiente de revisión por RRHH.
                </p>
              </>
            ) : (
              <p style={styles.textoLectura}>
                {tiene ? proceso.comentarioAuditoria : 'Este proceso no tiene observaciones.'}
              </p>
            )}

            {tiene && (
              <div style={styles.meta}>
                <span>Registrada: {formatFecha(proceso.comentarioAt)}</span>
                <span style={{ color: revisado ? '#0B662A' : '#E65100', fontWeight: 700 }}>
                  {revisado
                    ? `Revisada: ${formatFecha(proceso.comentarioCheckAt)}`
                    : 'Pendiente de revisión'}
                </span>
              </div>
            )}

            <div style={styles.botones}>
              <button style={styles.btnSecundario} onClick={() => setAbierto(false)} disabled={guardando}>
                Cerrar
              </button>

              {puedeComentar && tiene && (
                <button
                  style={{ ...styles.btnSecundario, color: '#E53E3E', borderColor: '#E53E3E' }}
                  onClick={() => setConfirmarBorrar(true)}
                  disabled={guardando}
                >
                  Borrar
                </button>
              )}

              {puedeRevisar && tiene && !revisado && (
                <button style={styles.btnPrimario} onClick={handleRevisar} disabled={guardando}>
                  Marcar como revisado
                </button>
              )}

              {puedeComentar && (
                <button
                  style={{ ...styles.btnPrimario, opacity: guardarDeshabilitado ? 0.5 : 1 }}
                  onClick={handleGuardar}
                  disabled={guardarDeshabilitado}
                >
                  Guardar
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <ConfirmarCambiosModal
        visible={confirmarBorrar}
        onCancelar={() => setConfirmarBorrar(false)}
        onConfirmar={handleBorrar}
        titulo="¿Deseas borrar esta observación?"
        descripcion="Se eliminará la observación y su estado de revisión. Esta acción no se puede deshacer."
        tipo="error"
      />

      <MensajeModal
        tipo={mensaje?.tipo ?? null}
        mensaje={mensaje?.texto ?? undefined}
        onClose={() => setMensaje(null)}
      />
    </>
  );
}

const styles = {
  iconBtn:  { background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' },
  badge:    { position: 'absolute', top: '-4px', right: '-5px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#0B662A', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  overlay:  { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 900 },
  modal:    { backgroundColor: '#fff', borderRadius: '20px', padding: '32px 36px', width: '460px', maxWidth: '92vw', display: 'flex', flexDirection: 'column', gap: '12px', fontFamily: 'Nunito, sans-serif', textAlign: 'left' },
  titulo:   { fontSize: '18px', fontWeight: '800', color: '#272525', margin: 0 },
  textarea: { border: '1px solid #D0D0D0', borderRadius: '8px', padding: '10px 12px', fontSize: '13px', fontFamily: 'Nunito, sans-serif', outline: 'none', resize: 'vertical', color: '#272525' },
  contador: { fontSize: '11px', color: '#A3A3A3', textAlign: 'right', marginTop: '-8px' },
  ayuda:    { fontSize: '12px', color: '#A3A3A3', margin: 0 },
  textoLectura: { fontSize: '14px', color: '#272525', margin: 0, lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word' },
  meta:     { display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '12px', color: '#A3A3A3' },
  botones:  { display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap', marginTop: '8px' },
  btnSecundario: { backgroundColor: '#fff', color: '#272525', border: '1px solid #D0D0D0', borderRadius: '8px', padding: '10px 20px', fontSize: '13px', fontWeight: '700', fontFamily: 'Nunito, sans-serif', cursor: 'pointer' },
  btnPrimario:   { backgroundColor: '#0B662A', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 20px', fontSize: '13px', fontWeight: '700', fontFamily: 'Nunito, sans-serif', cursor: 'pointer' },
};