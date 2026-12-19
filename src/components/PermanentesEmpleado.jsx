import { useState, useEffect, useCallback } from 'react';
import payrollService from '../services/payrollService';
import { useAuthStore } from '../store/authStore';

const dinero = (v) => '$' + Number(v ?? 0).toLocaleString('es-CO', { maximumFractionDigits: 2 });

// Acepta coma o punto, hasta 2 decimales, mayor a 0 y máximo 100
const leerPorcentaje = (texto) => {
  if (!/^\d{1,3}([.,]\d{1,2})?$/.test(texto.trim())) return null;
  const n = Number(texto.trim().replace(',', '.'));
  return n > 0 && n <= 100 ? n : null;
};

const mensajeDe = (err, porDefecto) => err.response?.data?.mensaje ?? porDefecto;

export default function PermanentesEmpleado({ procesoId, empleadoId, editable, recargarKey }) {
  const { usuario } = useAuthStore();
  const puedeEditar = editable
    && usuario?.rolUsuario !== 'CLIENTE_EMPRESA'
    && usuario?.rolUsuario !== 'AUDITOR';

  const [filas, setFilas] = useState([]);
  const [advertencias, setAdvertencias] = useState([]);
  const [borradores, setBorradores] = useState({});
  const [guardando, setGuardando] = useState(null);
  const [error, setError] = useState('');

  const cargar = useCallback(() =>
    payrollService.getPermanentesEmpleado(procesoId, empleadoId)
      .then(({ data }) => {
        setFilas(data.permanentes);
        setAdvertencias(data.advertencias);
        setError('');
      })
      .catch((err) => setError(mensajeDe(err, 'No se pudieron cargar los conceptos permanentes.'))),
  [procesoId, empleadoId]);

  // recargarKey cambia cuando cambian las novedades (para refrescar las advertencias)
  useEffect(() => { cargar(); }, [cargar, recargarKey]);

  const limpiarBorrador = (id) =>
    setBorradores((prev) => {
      const copia = { ...prev };
      delete copia[id];
      return copia;
    });

  const guardar = async (id, payload) => {
    setGuardando(id);
    try {
      await payrollService.actualizarPermanente(procesoId, empleadoId, id, payload);
      limpiarBorrador(id);
      await cargar();
    } catch (err) {
      setError(mensajeDe(err, 'No se pudo guardar el cambio.'));
    } finally {
      setGuardando(null);
    }
  };

  if (filas.length === 0 && !error) return null;

  return (
    <div style={estilos.caja}>
      <p style={estilos.titulo}>Conceptos permanentes ({filas.length})</p>

      {error && <p style={estilos.error}>{error}</p>}

      {advertencias.map((a) => (
        <p key={a} role="alert" style={estilos.advertencia}>{a}</p>
      ))}

      {filas.map((f) => {
        const id = f.contratoConceptId;
        const texto = borradores[id] ?? String(Number(f.porcentaje));
        const valor = leerPorcentaje(texto);
        const cambiado = borradores[id] !== undefined && valor !== Number(f.porcentaje);
        const ocupado = guardando === id;
        const ajustado = f.omitido || Number(f.porcentaje) !== 100;

        return (
          <div key={id} style={{ ...estilos.fila, opacity: f.omitido ? 0.65 : 1 }}>
            <div style={{ flex: 1, minWidth: '220px' }}>
              <p style={estilos.nombre}>{f.nombreConcepto}</p>
              <p style={estilos.detalle}>
                Valor del perfil: {dinero(f.valorPerfil)}
                {' · '}
                {f.omitido
                  ? <strong>Omitido en este periodo</strong>
                  : <>A aplicar: <strong>{dinero(f.valorAplicado)}</strong></>}
              </p>
              {cambiado && valor !== null && <p style={estilos.detalle}>Cambio sin aplicar</p>}
              {borradores[id] !== undefined && valor === null && (
                <p style={estilos.error}>El porcentaje debe ser mayor a 0 y máximo 100 (hasta 2 decimales).</p>
              )}
            </div>

            {puedeEditar && (
              <div style={estilos.acciones}>
                {!f.omitido && (
                  <>
                    <label style={estilos.detalle}>
                      %{' '}
                      <input
                        value={texto}
                        inputMode="decimal"
                        aria-label={`Porcentaje de ${f.nombreConcepto}`}
                        style={estilos.input}
                        disabled={ocupado}
                        onChange={(e) => setBorradores((prev) => ({ ...prev, [id]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && cambiado && valor !== null) guardar(id, { porcentaje: valor });
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      style={{ ...estilos.boton, opacity: cambiado && valor !== null ? 1 : 0.4 }}
                      disabled={ocupado || !cambiado || valor === null}
                      onClick={() => guardar(id, { porcentaje: valor })}
                    >
                      Aplicar
                    </button>
                    <button
                      type="button"
                      style={{ ...estilos.boton, ...estilos.botonQuitar }}
                      disabled={ocupado}
                      onClick={() => guardar(id, { omitido: true })}
                    >
                      Quitar en este periodo
                    </button>
                  </>
                )}
                {ajustado && (
                  <button
                    type="button"
                    style={estilos.boton}
                    disabled={ocupado}
                    onClick={() => guardar(id, { porcentaje: 100, omitido: false })}
                  >
                    Restablecer
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const estilos = {
  caja: { border: '1px solid #E0E0E0', borderRadius: '8px', padding: '12px 14px', marginTop: '12px' },
  titulo: { fontSize: '13px', fontWeight: 800, color: '#272525', margin: '0 0 8px 0' },
  fila: { display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', padding: '8px 0', borderTop: '1px solid #F0F0F0' },
  nombre: { fontSize: '13px', fontWeight: 700, color: '#272525', margin: 0 },
  detalle: { fontSize: '12px', color: '#666', margin: '2px 0 0 0' },
  acciones: { display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' },
  input: { width: '64px', padding: '5px 6px', border: '1px solid #D0D0D0', borderRadius: '6px', fontSize: '12px' },
  boton: { border: '1px solid #D0D0D0', borderRadius: '6px', background: '#fff', padding: '5px 10px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', color: '#272525' },
  botonQuitar: { color: '#C53030', borderColor: '#FEB2B2' },
  advertencia: { backgroundColor: '#FEF3C7', color: '#92400E', borderRadius: '6px', padding: '8px 10px', fontSize: '12px', margin: '0 0 8px 0' },
  error: { color: '#C53030', fontSize: '12px', margin: '4px 0' },
};