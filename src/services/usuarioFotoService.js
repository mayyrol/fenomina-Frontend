import axiosInstance from '../api/axiosInstance';

const SUBIDA = { timeout: 60000 };
const EXTENSIONES = ['png', 'jpg', 'jpeg'];
const MAX_BYTES = 5 * 1024 * 1024;

export const ACCEPT_FOTO = '.png,.jpg,.jpeg';
export const MENSAJE_FOTO_INVALIDA = 'Solo se permiten imágenes PNG o JPG de máximo 5 MB.';

export function esFotoValida(archivo) {
  const extension = archivo.name.split('.').pop().toLowerCase();
  return EXTENSIONES.includes(extension) && archivo.size > 0 && archivo.size <= MAX_BYTES;
}

export const usuarioFotoService = {
  crear: (datos, archivo) => {
    const formData = new FormData();
    formData.append('datos', new Blob([JSON.stringify(datos)], { type: 'application/json' }));
    formData.append('foto', archivo);
    return axiosInstance.post('/auth/usuarios', formData, SUBIDA);
  },

  obtenerMia: () => axiosInstance.get('/auth/usuarios/me/foto', { responseType: 'blob' }),

  obtener: (id) => axiosInstance.get(`/auth/usuarios/${id}/foto`, { responseType: 'blob' }),

  subir: (id, archivo) => {
    const formData = new FormData();
    formData.append('foto', archivo);
    return axiosInstance.put(`/auth/usuarios/${id}/foto`, formData, SUBIDA);
  },

  eliminar: (id) => axiosInstance.delete(`/auth/usuarios/${id}/foto`),
};