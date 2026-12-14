import { useEffect, useState } from 'react';
import { usuarioFotoService } from '../../../services/usuarioFotoService';

export function useFotoUsuario(id, version) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!version) return;

    let activo = true;
    let objectUrl = null;

    usuarioFotoService.obtener(id)
      .then(({ data }) => {
        if (!activo) return;
        objectUrl = URL.createObjectURL(data);
        setUrl(objectUrl);
      })
      .catch(() => {});

    return () => {
      activo = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setUrl(null);
    };
  }, [id, version]);

  return url;
}