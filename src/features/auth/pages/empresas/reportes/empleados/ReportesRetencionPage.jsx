import AvatarUsuario from '../../../../../../components/AvatarUsuario';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../../../../../../store/authStore';
import { Percent, ChevronLeft, Search } from 'lucide-react';
import { useHistoricos } from "../../../../hooks/useHistoricos";
import historicosService from '../../../../../../services/historicosService';
import { exportarExcel } from '../../../../../../utils/exportExcel';

function BarraAcciones({ children }) {
  return (
    <div
      style={{
        position: 'sticky',
        bottom: '-24px', 
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        padding: '60px 32px 24px 32px',
        background: 'linear-gradient(to top, #F0F2F5 30%, transparent 100%)',
        zIndex: 100,
        flexWrap: 'wrap',
        marginTop: '-40px',
        boxSizing: 'border-box',
        pointerEvents: 'none',
      }}
    >
      <div style={{ display: 'flex', gap: '16px', pointerEvents: 'all' }}>
        {children}
      </div>
    </div>
  );
}
const btnSecundario = {
  color: '#272525',
  border: '1px solid #D0D0D0',
  borderRadius: '8px',
  padding: '14px 40px',
  fontSize: '14px',
  fontWeight: '700',
  fontFamily: 'Nunito, sans-serif',
  cursor: 'pointer',
  backgroundColor: '#fff',
};

const fmt = (v) => v == null ? '-' : '$' + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const OPCIONES_PAGINA = [10, 25, 50];

export default function ReportesRetencionPage() {
  const navigate    = useNavigate();
  const { id }      = useParams();
  const { usuario } = useAuthStore();

  const nombre = `${usuario?.nombresUsuario ?? ''} ${usuario?.apellidosUsuario ?? ''}`.trim();
  const cargo  = usuario?.cargoUsuario ?? '';

  const [busqueda,  setBusqueda]  = useState('');
  const [anioFiltro, setAnioFiltro] = useState('');
  const [pagina,    setPagina]    = useState(0);
  const [porPagina, setPorPagina] = useState(10);

  const [hoverDescargar, setHoverDescargar] = useState(false);

  const handlePorPagina = (v) => { setPorPagina(v); setPagina(0); };

  const paramsBase = { empresaId: id, page: 0, size: 500 };

  const { datos: rawDatos, cargando } = useHistoricos(historicosService.getRetefuente, paramsBase);

  const filtrarDatos = (datos) => datos.filter(r => {
    if (anioFiltro && !String(r.anio ?? '').startsWith(anioFiltro)) return false;
    if (busqueda) {
      if (/^\d+$/.test(busqueda.trim())) {
        if (!String(r.documentoEmp ?? '').startsWith(busqueda)) return false;
      } else {
        const nm = `${r.nombresEmp ?? ''} ${r.apellidosEmp ?? ''}`.toLowerCase();
        if (!nm.includes(busqueda.toLowerCase())) return false;
      }
    }
    return true;
  });

  const datosActivos  = filtrarDatos(rawDatos);
  const totalFiltrado = datosActivos.length;
  const totalPaginas  = Math.max(1, Math.ceil(totalFiltrado / porPagina));
  const datosPagina   = datosActivos.slice(pagina * porPagina, (pagina + 1) * porPagina);

  const EXCEL_HEADERS_RETENCION = ['#','Nombre(s)','Apellidos','Número de documento','Año','Periodo','Total retenido'];

  const handleDescargarExcel = () => {
    const filas = datosActivos.map((r, i) => [i + 1, r.nombresEmp, r.apellidosEmp, r.documentoEmp, r.anio, r.periodo, r.totalRetefuente ?? 0]);
    exportarExcel(EXCEL_HEADERS_RETENCION, filas, 'Retencion en la fuente');
  };

  return (
    <div style={styles.container}>

      <div style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Percent size={18} color="#0B662A" />
          <div>
            <h2 style={styles.titulo}>Reportes Retención en la Fuente</h2>
            <p style={styles.subtitulo}>Gestiona los reportes de retención en la fuente de los empleados asociados a la empresa</p>
          </div>
        </div>
        <div style={styles.perfilBox}>
          <div style={styles.avatar}><AvatarUsuario size={22} /></div>
          <div>
            <p style={styles.perfilNombre}>{nombre}</p>
            <p style={styles.perfilCargo}>{cargo}</p>
          </div>
        </div>
      </div>

      <div style={styles.toolbarCard}>
        <div>
          <p style={styles.totalNum}>{totalFiltrado}</p>
          <p style={styles.totalLabel}>Total registros</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
          <div style={styles.searchBox}>
            <Search size={14} color="#A3A3A3" />
            <input
              style={styles.searchInput}
              placeholder="Buscar por nombre o n° de documento"
              value={busqueda}
              onChange={(e) => { setBusqueda(e.target.value); setPagina(0); }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '11px', color: '#A3A3A3', fontWeight: '600' }}>Año</span>
            <div style={styles.filtroInputBox}>
              <input
                type="text"
                style={styles.filtroInput}
                placeholder="Ej: 2026"
                value={anioFiltro}
                onChange={(e) => { setAnioFiltro(e.target.value); setPagina(0); }}
              />
            </div>
          </div>

          <button
            style={{
              background: hoverDescargar ? 'linear-gradient(135deg, #0B662A, #1a9e45)' : '#0B662A',
              border: 'none', borderRadius: '8px', padding: '10px 24px',
              fontSize: '13px', fontWeight: '700', fontFamily: 'Nunito, sans-serif',
              cursor: 'pointer', color: '#fff', transition: 'background 0.3s ease', flexShrink: 0,
            }}
            onMouseEnter={() => setHoverDescargar(true)}
            onMouseLeave={() => setHoverDescargar(false)}
            onClick={handleDescargarExcel}
            disabled={cargando || datosActivos.length === 0}
          >
            Descargar en Excel
          </button>

        </div>

      </div>

      <div style={styles.tabsRow}>
        <div style={styles.tabsBox}>
          <button style={{ ...styles.tab, ...styles.tabActivo }}>
            Retención en la fuente empleados
          </button>
        </div>
        <div style={styles.porPaginaBox}>
          <span style={styles.porPaginaLabel}>Resultados por página:</span>
          <select value={porPagina} onChange={(e) => handlePorPagina(Number(e.target.value))} style={styles.porPaginaSelect}>
            {OPCIONES_PAGINA.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div style={styles.card}>
        <p style={styles.tableTitle}>Histórico Detalles Retenciones en la Fuente</p>
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                {['#', 'Nombre(s)', 'Apellidos', 'Número de documento',
                  'Año', 'Periodo', 'Total retenido']
                  .map(h => <th key={h} style={styles.th}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {cargando ? (
                <tr><td colSpan={7} style={styles.tdCentro}>Cargando...</td></tr>
              ) : datosPagina.length === 0 ? (
                <tr><td colSpan={7} style={styles.tdCentro}>Sin resultados</td></tr>
              ) : datosPagina.map((r, index) => (
                <tr key={index} style={index % 2 === 0 ? styles.trPar : styles.trImpar}>
                  <td style={styles.td}>{String(index + 1 + pagina * porPagina).padStart(2, '0')}</td>
                  <td style={styles.td}>{r.nombresEmp}</td>
                  <td style={styles.td}>{r.apellidosEmp}</td>
                  <td style={styles.td}>{r.documentoEmp}</td>
                  <td style={styles.td}>{r.anio}</td>
                  <td style={styles.td}>{r.periodo}</td>
                  <td style={{ ...styles.td, fontWeight: '700' }}>{fmt(r.totalRetefuente)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={styles.paginacion}>
          {Array.from({ length: totalPaginas }, (_, i) => (
            <button key={i} onClick={() => setPagina(i)}
              style={{ ...styles.pageBtn, ...(pagina === i ? styles.pageBtnActivo : {}) }}>
              {i + 1}
            </button>
          ))}
          <button onClick={() => setPagina(totalPaginas - 1)} style={styles.pageBtn}
            disabled={pagina === totalPaginas - 1}>{'>>'}</button>
        </div>
      </div>

      {/* Volver */}
      <BarraAcciones justificar="flex-start">
        <button
          style={{ ...btnSecundario, padding: '10px 24px' }}
          onClick={() => navigate(`/empresas/${id}/reportes/empleados`)}
        >
          Volver
        </button>
      </BarraAcciones>

    </div>
  );
}

const styles = {
  container:       { padding: '0', fontFamily: 'Nunito, sans-serif', display: 'flex', flexDirection: 'column', gap: '16px' },
  header:          { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  titulo:          { fontSize: '18px', fontWeight: '800', color: '#272525', margin: 0 },
  subtitulo:       { fontSize: '12px', color: '#A3A3A3', margin: 0 },
  perfilBox:       { display: 'flex', alignItems: 'center', gap: '10px' },
  avatar:          { width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#D0D0D0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  perfilNombre:    { fontSize: '13px', fontWeight: '700', color: '#272525', margin: 0, lineHeight: 1.3 },
  perfilCargo:     { fontSize: '11px', color: '#A3A3A3', fontWeight: '400', margin: 0 },
  volverBtn:       { display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', color: '#272525', fontFamily: 'Nunito, sans-serif', padding: 0, width: 'fit-content' },
  toolbarCard:     { backgroundColor: '#fff', borderRadius: '12px', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  totalNum:        { fontSize: '28px', fontWeight: '800', color: '#272525', margin: 0 },
  totalLabel:      { fontSize: '12px', color: '#A3A3A3', margin: 0 },
  searchBox:       { display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #0B662A', borderRadius: '8px', padding: '8px 14px', backgroundColor: '#fff', width: '320px' },
  searchInput:     { border: 'none', outline: 'none', boxShadow: 'none', backgroundColor: 'transparent', fontSize: '13px', width: '100%', fontFamily: 'Nunito, sans-serif' },
  filtroInputBox:  { display: 'flex', alignItems: 'center', border: '1px solid #0B662A', borderRadius: '8px', padding: '8px 14px', backgroundColor: '#fff', width: '100px' },
  filtroInput:     { border: 'none', outline: 'none', boxShadow: 'none', backgroundColor: 'transparent', fontSize: '13px', width: '100%', fontFamily: 'Nunito, sans-serif' },
  tabsRow:         { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E8E8E8' },
  tabsBox:         { display: 'flex' },
  tab:             { background: 'none', border: 'none', borderBottom: '2px solid transparent', padding: '10px 16px', fontSize: '13px', fontWeight: '600', color: '#A3A3A3', cursor: 'pointer', fontFamily: 'Nunito, sans-serif', whiteSpace: 'nowrap' },
  tabActivo:       { color: '#0B662A', borderBottom: '2px solid #0B662A' },
  porPaginaBox:    { display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '4px', flexShrink: 0 },
  porPaginaLabel:  { fontSize: '13px', color: '#A3A3A3', fontFamily: 'Nunito, sans-serif', whiteSpace: 'nowrap' },
  porPaginaSelect: { border: '1px solid #D0D0D0', borderRadius: '8px', padding: '6px 28px 6px 12px', fontSize: '13px', fontWeight: '600', color: '#272525', fontFamily: 'Nunito, sans-serif', cursor: 'pointer', outline: 'none', appearance: 'none', backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23272525\' stroke-width=\'2\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundColor: '#fff' },
  card:            { backgroundColor: '#fff', borderRadius: '16px', padding: '24px' },
  tableTitle:      { fontSize: '15px', fontWeight: '800', color: '#272525', margin: '0 0 16px 0' },
  tableWrapper:    { overflowX: 'auto', width: '100%' },
  table:           { width: '100%', borderCollapse: 'collapse', minWidth: '700px' },
  th:              { fontSize: '12px', fontWeight: '700', color: '#A3A3A3', padding: '10px 12px', textAlign: 'center', borderBottom: '1px solid #F0F0F0', whiteSpace: 'nowrap' },
  td:              { fontSize: '13px', color: '#272525', padding: '12px 12px', textAlign: 'center', whiteSpace: 'nowrap' },
  tdCentro:        { textAlign: 'center', padding: '20px', color: '#A3A3A3' },
  trPar:           { backgroundColor: '#fff' },
  trImpar:         { backgroundColor: '#FAFAFA' },
  paginacion:      { display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '20px' },
  pageBtn:         { width: '36px', height: '36px', borderRadius: '6px', border: '1px solid #D0D0D0', cursor: 'pointer', fontSize: '13px', fontWeight: '600', backgroundColor: '#fff', color: '#272525', fontFamily: 'Nunito, sans-serif' },
  pageBtnActivo:   { backgroundColor: '#0B662A', color: '#fff', border: '1px solid #0B662A' },
};
