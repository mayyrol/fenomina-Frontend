import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PREFIJO = 'vista:';

export function reiniciarVista(ruta) {
  const inicio = `${PREFIJO}${ruta}:`;
  Object.keys(sessionStorage)
    .filter((k) => k.startsWith(inicio))
    .forEach((k) => sessionStorage.removeItem(k));
}

export function useVistaPersistente(campo, inicial) {
  const { pathname } = useLocation();
  const clave = `${PREFIJO}${pathname}:${campo}`;

  const [valor, setValor] = useState(() => {
    try {
      const guardado = sessionStorage.getItem(clave);
      return guardado === null ? inicial : JSON.parse(guardado);
    } catch {
      return inicial;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(clave, JSON.stringify(valor));
    } catch {
    }
  }, [clave, valor]);

  return [valor, setValor];
}