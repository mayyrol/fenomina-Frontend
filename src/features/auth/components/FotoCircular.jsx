import { useEffect, useRef } from 'react';
import { UserRound } from 'lucide-react';

function VistaPrevia({ archivo }) {
  const imagen = useRef(null);

  useEffect(() => {
    const url = URL.createObjectURL(archivo);
    imagen.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [archivo]);

  return <img ref={imagen} alt="Vista previa de la foto" style={styles.imagen} />;
}

export default function FotoCircular({ url, archivo, size = 96 }) {
  let contenido = <UserRound size={size / 2} color="#A3A3A3" />;
  if (archivo) contenido = <VistaPrevia archivo={archivo} />;
  else if (url) contenido = <img src={url} alt="Foto de perfil" style={styles.imagen} />;

  return <div style={{ ...styles.circulo, width: size, height: size }}>{contenido}</div>;
}

const styles = {
  circulo: {
    borderRadius: '50%', backgroundColor: '#e0e0e0', overflow: 'hidden',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  imagen: { width: '100%', height: '100%', objectFit: 'cover' },
};