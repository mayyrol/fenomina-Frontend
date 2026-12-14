import { useState, useEffect } from 'react';
import { mensajeError } from '../../../services/inicioService';

export function useRecursos(servicio, onAccion) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    servicio.listar()
      .then(({ data }) => setItems(data))
      .catch((error) => onAccion('error', mensajeError(error, 'No se pudo cargar la información.')));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [servicio]);

  const guardar = async (formulario, datos) => {
    try {
      if (formulario.modo === 'editar') {
        const { data } = await servicio.actualizar(formulario.item.id, datos);
        setItems((prev) => prev.map((it) => (it.id === data.id ? data : it)));
      } else {
        const { data } = await servicio.crear(datos);
        setItems((prev) => [...prev, data]);
      }
      onAccion('exito', 'Información guardada correctamente.');
      return true;
    } catch (error) {
      onAccion('error', mensajeError(error, 'No se pudo guardar.'));
      return false;
    }
  };

  const eliminar = async (id) => {
    const quitar = () => setItems((prev) => prev.filter((it) => it.id !== id));
    try {
      await servicio.eliminar(id);
      quitar();
      onAccion('exito', 'Publicación eliminada.');
    } catch (error) {
      if (error.response?.status === 404) quitar();
      onAccion('error', mensajeError(error, 'No se pudo eliminar.'));
    }
  };

  return { items, guardar, eliminar };
}