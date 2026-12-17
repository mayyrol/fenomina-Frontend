import { useState } from 'react';
import SelectorFoto from './SelectorFoto';
import ConfirmarCambiosModal from '../../../components/ConfirmarCambiosModal';
import MensajeModal from '../../../components/MensajeModal';
import { useFotoUsuario } from '../hooks/useFotoUsuario';
import { usuarioFotoService } from '../../../services/usuarioFotoService';
import { useAuthStore } from '../../../store/authStore';
import { useFotoPerfilStore } from '../../../store/useFotoPerfilStore';

export default function SeccionFotoUsuario({ usuarioId, nombre, tieneFoto }) {
  const usuarioActualId = useAuthStore((estado) => estado.usuario?.usuarioId);
  const esPropia = usuarioId === usuarioActualId;

  const [version, setVersion] = useState(tieneFoto ? 1 : 0);
  const [archivo, setArchivo] = useState(null);
  const [accion, setAccion] = useState(null); // 'guardando' | 'eliminando'
  const [confirmando, setConfirmando] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const url = useFotoUsuario(usuarioId, version);

  const actualizarAvatar = () => {
    if (esPropia) useFotoPerfilStore.getState().cargar(usuarioId, true);
  };

  const guardar = async () => {
    setAccion('guardando');
    try {
      await usuarioFotoService.subir(usuarioId, archivo);
      setArchivo(null);
      setVersion((v) => v + 1);
      actualizarAvatar();
      setMensaje({ tipo: 'exito', texto: 'La foto de perfil se guardó correctamente.' });
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.response?.data?.message || 'No se pudo guardar la foto. Intenta de nuevo.' });
    } finally {
      setAccion(null);
    }
  };

  const sinFoto = () => {
    setVersion(0);
    actualizarAvatar();
  };

  const eliminar = async () => {
    setConfirmando(false);
    setAccion('eliminando');
    try {
      await usuarioFotoService.eliminar(usuarioId);
      sinFoto();
      setMensaje({ tipo: 'exito', texto: 'La foto de perfil se eliminó correctamente.' });
    } catch (err) {
      if (err.response?.data?.errorCode === 'AUTH_011') {
        sinFoto();
        setMensaje({ tipo: 'error', texto: 'El usuario ya no tiene foto de perfil.' });
      } else {
        setMensaje({ tipo: 'error', texto: 'No se pudo eliminar la foto. Intenta de nuevo.' });
      }
    } finally {
      setAccion(null);
    }
  };

  return (
    <div style={styles.seccion}>
      <h2 style={styles.titulo}>Foto de perfil</h2>

      <SelectorFoto archivo={archivo} urlActual={url} onSeleccionar={setArchivo} deshabilitado={!!accion}>
        {archivo && (
          <>
            <button type="button" onClick={guardar} disabled={!!accion} style={styles.btnGuardar}>
              {accion === 'guardando' ? 'Guardando...' : 'Guardar foto'}
            </button>
            <button type="button" onClick={() => setArchivo(null)} disabled={!!accion} style={styles.btnCancelar}>
              Cancelar
            </button>
          </>
        )}
        {!archivo && version > 0 && (
          <button type="button" onClick={() => setConfirmando(true)} disabled={!!accion} style={styles.btnEliminar}>
            {accion === 'eliminando' ? 'Eliminando...' : 'Eliminar foto'}
          </button>
        )}
      </SelectorFoto>

      <ConfirmarCambiosModal
        visible={confirmando}
        tipo="error"
        titulo={esPropia ? '¿Eliminar tu foto de perfil?' : '¿Eliminar la foto de perfil?'}
        descripcion={esPropia
          ? 'Esta acción no se puede deshacer.'
          : `Se eliminará la foto de ${nombre}. Esta acción no se puede deshacer.`}
        onCancelar={() => setConfirmando(false)}
        onConfirmar={eliminar}
      />
      <MensajeModal tipo={mensaje?.tipo} mensaje={mensaje?.texto} onClose={() => setMensaje(null)} />
    </div>
  );
}

const boton = {
  padding: '8px 18px', borderRadius: '6px', fontSize: '13px',
  fontWeight: '700', cursor: 'pointer', fontFamily: 'Nunito, sans-serif',
};

const styles = {
  seccion: { backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #D0D0D0', padding: '20px 24px' },
  titulo: { fontSize: '14px', fontWeight: '700', color: '#272525', marginBottom: '16px' },
  btnGuardar: { ...boton, backgroundColor: '#0B662A', color: '#ffffff', border: '1px solid #0B662A' },
  btnCancelar: { ...boton, backgroundColor: '#ffffff', color: '#272525', border: '1px solid #D0D0D0' },
  btnEliminar: { ...boton, backgroundColor: '#ffffff', color: '#C62828', border: '1px solid #C62828' },
};