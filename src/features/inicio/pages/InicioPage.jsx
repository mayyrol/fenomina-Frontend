import AvatarUsuario from '../../../components/AvatarUsuario';
import { useState } from 'react';
import { useAuthStore } from '../../../store/authStore';
import HeroSection from '../components/HeroSection';
import FechasImportantesSection from '../components/FechasImportantesSection';
import PoliticasSection from '../components/PoliticasSection';
import CumpleanosSection from '../components/CumpleanosSection';
import ForoSection from '../components/ForoSection';
import MensajeModal from '../../../components/MensajeModal';

const ROLES_EDICION = ['SUPER_ADMIN', 'RRHH'];

function getDiaSemana() {
  const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const hoy = new Date();
  return `Hoy es ${dias[hoy.getDay()]}, ${hoy.getDate()} de ${meses[hoy.getMonth()]} de ${hoy.getFullYear()}`;
}

export default function InicioPage() {
  const { usuario } = useAuthStore();
  const [mensajeModal, setMensajeModal] = useState(null); // { tipo: 'exito'|'error', mensaje } | null

  const puedeEditar = ROLES_EDICION.includes(usuario?.rolUsuario);
  const puedeVer = usuario?.rolUsuario !== 'CLIENTE_EMPRESA';

  const mostrarMensaje = (tipo, mensaje) => setMensajeModal({ tipo, mensaje });

  return (
    <div style={styles.pageBackground}>
      <div style={styles.pageOverlay}>

        {/* Encabezado */}
        <div style={styles.encabezado}>
          <div>
            <p style={styles.bienvenidaTexto}>
              Bienvenido, {usuario?.nombresUsuario} {usuario?.apellidosUsuario} 👋
            </p>
            <p style={styles.fecha}>{getDiaSemana()}</p>
          </div>
          <div style={styles.userInfo}>
            <div style={styles.userAvatar}>
              <AvatarUsuario size={20} />
            </div>
            <div>
              <p style={styles.userName}>
                {usuario?.nombresUsuario} {usuario?.apellidosUsuario}
              </p>
              <p style={styles.userCargo}>{usuario?.cargoUsuario}</p>
            </div>
          </div>
        </div>

        <HeroSection puedeVer={puedeVer} />

        <FechasImportantesSection puedeEditar={puedeEditar} puedeVer={puedeVer} onAccion={mostrarMensaje} />

        <PoliticasSection puedeEditar={puedeEditar} puedeVer={puedeVer} onAccion={mostrarMensaje} />

        <CumpleanosSection puedeEditar={puedeEditar} puedeVer={puedeVer} onAccion={mostrarMensaje} />

        <ForoSection puedeEditar={puedeEditar} puedeVer={puedeVer} onAccion={mostrarMensaje} />

      </div>

      {mensajeModal && (
        <MensajeModal
          tipo={mensajeModal.tipo}
          mensaje={mensajeModal.mensaje}
          onClose={() => setMensajeModal(null)}
        />
      )}
    </div>
  );
}

const styles = {
  pageBackground: {
    backgroundColor: '#F8F9FD',
    minHeight: '100vh',
    width: '100%',
  },
  pageOverlay: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
    padding: '24px',
    minHeight: '100vh',
    boxSizing: 'border-box',
  },
  encabezado: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0',
  },
  bienvenidaTexto: { fontSize: '17px', fontWeight: '800', color: '#1a3a28' },
  fecha: { fontSize: '12px', color: '#6a8a78', marginTop: '2px' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '10px' },
  userAvatar: {
    width: '38px', height: '38px', borderRadius: '50%', backgroundColor: '#D0D0D0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  userName: { fontSize: '13px', fontWeight: '700', color: '#1a3a28', lineHeight: 1.2 },
  userCargo: { fontSize: '11px', color: '#6a8a78' },
};