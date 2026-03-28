import { Letra } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { formatDate } from 'shared-tsi';
import { getDayName } from '@contabilidad/shared/utils/funciones';

export function recalcularFechas(lista: Letra[], fechaOrigen: string) {
  const [year, month, day] = fechaOrigen.split('-').map(Number);
  let fechaBase = new Date(year, month - 1, day);

  return lista.map(item => {
    if (item.dias == null) {
      return { ...item, fvenci: null, dia: null };
    }

    fechaBase.setDate(fechaBase.getDate() + Number(item.dias));
    const fechaString = formatDate(fechaBase);

    return {
      ...item,
      fvenci: fechaString,
      dia: getDayName(fechaString)
    };
  });
}