import { useEffect } from 'react';
import { UserRound } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useFotoPerfilStore } from '../store/useFotoPerfilStore';

export default function AvatarUsuario({ size = 22 }) {
  const usuarioId = useAuthStore((estado) => estado.usuario?.usuarioId);
  const url = useFotoPerfilStore((estado) => estado.url);
  const cargar = useFotoPerfilStore((estado) => estado.cargar);

  useEffect(() => {
    if (usuarioId) cargar(usuarioId);
  }, [usuarioId, cargar]);

  if (!url) return <UserRound size={size} color="#A3A3A3" />;

  return <img src={url} alt="Foto de perfil" style={styles.foto} />;
}

const styles = {
  foto: { width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' },
};