import { create } from 'zustand';
import { useAuthStore } from './authStore';
import { usuarioFotoService } from '../services/usuarioFotoService';

// Cada petición nueva o limpieza invalida las respuestas anteriores
let peticion = 0;

export const useFotoPerfilStore = create((set, get) => {
  const reemplazarUrl = (url) => {
    const anterior = get().url;
    if (anterior) URL.revokeObjectURL(anterior);
    set({ url });
  };

  return {
    url: null,
    usuarioId: null,

    cargar: async (usuarioId, forzar = false) => {
      if (!forzar && get().usuarioId === usuarioId) return;

      const actual = ++peticion;
      if (get().usuarioId !== usuarioId) reemplazarUrl(null);
      set({ usuarioId });

      try {
        const { data } = await usuarioFotoService.obtenerMia();
        if (actual === peticion) reemplazarUrl(URL.createObjectURL(data));
      } catch (error) {
        if (actual !== peticion) return;
        // 404: no tiene foto. Otro error: se reintenta al volver a montar el avatar
        if (error.response?.status === 404) reemplazarUrl(null);
        else set({ usuarioId: null });
      }
    },

    limpiar: () => {
      peticion++;
      reemplazarUrl(null);
      set({ usuarioId: null });
    },
  };
});

useAuthStore.subscribe((estado, anterior) => {
  if (anterior.accessToken && !estado.accessToken) {
    useFotoPerfilStore.getState().limpiar();
  }
});