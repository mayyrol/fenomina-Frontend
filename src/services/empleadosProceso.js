import payrollService from './payrollService';
import { useNominaStore } from '../store/useNominaStore';

// Carga en el store la seleccion guardada en el servidor para este proceso
export async function hidratarSeleccion(proceso) {
  if (!proceso) return;

  const { data } = await payrollService.getEmpleadosProceso(proceso.procesoLiquiId);
  const store = useNominaStore.getState();
  const mismoProceso =
    store.procesoActual?.procesoLiquiId === proceso.procesoLiquiId;

  if (data.length > 0) {
    store.setProcesoActual(proceso);
    store.setEmpleadosSeleccionados(data.map(e => e.empleadoId));
    store.setDiasLaborados(Object.fromEntries(
      data
        .filter(e => e.diasLaborados !== null)
        .map(e => [e.empleadoId, e.diasLaborados])
    ));
  } else if (!mismoProceso) {
    // Nunca reutilizar la seleccion de otro proceso
    store.limpiarProceso();
    store.setProcesoActual(proceso);
  }
}

// Guarda en el servidor la seleccion del store (solo aplica en BORRADOR)
export async function persistirSeleccion(procesoId) {
  const { procesoActual, empleadosSeleccionados, diasLaborados } =
    useNominaStore.getState();

  if (procesoActual?.procesoLiquiId !== Number(procesoId)) return;
  if (empleadosSeleccionados.length === 0) return;

  const diasValidos = (valor) => {
    if (valor === undefined || valor === null) return null;
    const dias = Number(valor);
    return Number.isInteger(dias) && dias >= 0 && dias <= 30 ? dias : null;
  };

  await payrollService.guardarEmpleadosProceso(
    procesoId,
    empleadosSeleccionados.map(empleadoId => ({
      empleadoId,
      diasLaborados: diasValidos(diasLaborados[empleadoId]),
    }))
  );
}