export const CONCEPTO_OTROS_SALARIO = 'Otros pagos que constituyen salario';
export const CONCEPTO_OTROS_NO_SALARIO = 'Otros pagos que no constituyen salario permanente';
export const CONCEPTO_RETENCION = 'Retención en la fuente';

export const NOMBRES_PERMANENTES = [
  CONCEPTO_OTROS_SALARIO,
  CONCEPTO_OTROS_NO_SALARIO,
  CONCEPTO_RETENCION,
];

// Concepto ya guardado que hoy no se ofrece (16, 18, 20): solo lectura
export const esConceptoLegado = (c) =>
  Boolean(c.contratoConceptId && c.conceptoNombre && !NOMBRES_PERMANENTES.includes(c.conceptoNombre));

// Devuelve el mensaje de error, o null si todo está bien
export const validarConceptosPermanentes = (conceptos) => {
  const usados = new Set();
  for (const c of conceptos) {
    if (esConceptoLegado(c)) continue;

    const tieneConcepto = Boolean(c.conceptoNominaId);
    const tieneValor = c.valor !== '' && c.valor !== null && c.valor !== undefined;
    if (!tieneConcepto && !tieneValor) continue;

    if (!tieneConcepto) return 'Selecciona el nombre del concepto permanente para el valor ingresado.';
    if (!(Number(c.valor) > 0)) return 'El valor de cada concepto permanente debe ser mayor a cero.';
    if (usados.has(String(c.conceptoNominaId))) return 'No puedes repetir un concepto permanente.';
    usados.add(String(c.conceptoNominaId));
  }
  return null;
};

// ¿Hay algún "otros pagos" (salarial o no) entre los conceptos elegidos?
export const tieneOtrosPagos = (conceptos, catalogo) =>
  conceptos.some((c) => {
    const item = catalogo.find((x) => String(x.conceptoNominaId) === String(c.conceptoNominaId));
    return item?.nombreConcepNomina === CONCEPTO_OTROS_SALARIO
      || item?.nombreConcepNomina === CONCEPTO_OTROS_NO_SALARIO;
  });