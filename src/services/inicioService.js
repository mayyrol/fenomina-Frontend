import axiosInstance from '../api/axiosInstance';

const SUBIDA = { timeout: 60000 };

function formulario({ titulo, descripcion, archivo }) {
  const formData = new FormData();
  formData.append(
    'datos',
    new Blob([JSON.stringify({ titulo, descripcion })], { type: 'application/json' })
  );
  if (archivo) formData.append('archivo', archivo);
  return formData;
}

const recurso = (ruta) => ({
  listar: () => axiosInstance.get(ruta),
  crear: (datos) => axiosInstance.post(ruta, formulario(datos), SUBIDA),
  actualizar: (id, datos) => axiosInstance.put(`${ruta}/${id}`, formulario(datos), SUBIDA),
  eliminar: (id) => axiosInstance.delete(`${ruta}/${id}`),
});

export const fechasService = recurso('/api/master/fechas-importantes');
export const politicasService = recurso('/api/master/politicas');

export const cumpleanosService = {
  obtener: () => axiosInstance.get('/api/master/cumpleanos'),
  guardar: (archivo) => {
    const formData = new FormData();
    formData.append('archivo', archivo);
    return axiosInstance.post('/api/master/cumpleanos', formData, SUBIDA);
  },
};

export const foroService = {
  listar: (periodo, page = 0, size = 10) =>
    axiosInstance.get('/api/master/foro/publicaciones', { params: { periodo, page, size } }),
  crear: (datos) =>
    axiosInstance.post('/api/master/foro/publicaciones', formulario(datos), SUBIDA),
  eliminar: (id) => axiosInstance.delete(`/api/master/foro/publicaciones/${id}`),
};

export const descargarArchivo = (ruta) =>
  axiosInstance.get(`/api/master/inicio/archivos/${ruta}`, { responseType: 'blob', ...SUBIDA });

export const mensajeError = (error, porDefecto) =>
  error.response?.data?.message
  || Object.values(error.response?.data?.errors || {})[0]
  || porDefecto;