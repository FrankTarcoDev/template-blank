import { SesionService } from 'core-tsi';
import {
  ClaseDetalle,
  ClaseDetalleResponse,
} from '../models/clase-detalle.model';
import { cleanNumber, validaArray } from 'shared-tsi';
import { TIPOS_CLASE_DETALLE } from './constantes';

export function mapToClaseDetalle(
  data: ClaseDetalleResponse,
  tipo: string,
  idCia: number,
  coduser: string,
): ClaseDetalle {
  return {
    id_cia: idCia,
    numint: null,
    numite: null,
    clase: data.clase,
    desclase: data.desclase,
    codigo: '',
    vchar: '',
    vdate: '',
    ventero: null,
    vreal: null,
    vstrg: '',
    vtime: '',
    tipo: tipo,
    coderusercrea: coduser,
    coderuseractu: coduser,
    valor: '',
    observ: '',
    obliga: data.obliga,
  };
}

export function findTipoClaseDetalle(
  data: ClaseDetalleResponse,
): string | null {
  return (
    Object.keys(data).find(
      (key) =>
        TIPOS_CLASE_DETALLE.includes(key) &&
        data[key as keyof ClaseDetalleResponse] == 'S' &&
        data.swacti == 'S',
    ) || null
  );
}

export function getClasesDetalleDocumento(
  clasesDetalle: ClaseDetalleResponse[],
  sesion: SesionService,
): ClaseDetalle[] {
  return clasesDetalle
    .map((clase) => {
      const tipo = findTipoClaseDetalle(clase);
      return tipo
        ? mapToClaseDetalle(clase, tipo, sesion.getIdCia(), sesion.getCodUser())
        : null;
    })
    .filter((clase): clase is ClaseDetalle => clase !== null);
}

export function getTiposClasesDetalle(
  clasesDetalle: ClaseDetalleResponse[],
): string[] {
  return clasesDetalle
    .map(
      (clase) =>
        Object.keys(clase).find(
          (key) =>
            TIPOS_CLASE_DETALLE.includes(key) &&
            clase[key as keyof ClaseDetalleResponse] == 'S' &&
            clase.swacti == 'S',
        ) || null,
    )
    .filter((tipo): tipo is string => tipo !== null);
}

export function processClasesDetalle(
  sourceClases: ClaseDetalle[],
  clasesDetalle: ClaseDetalle[],
) {
  if (!validaArray(sourceClases)) return clasesDetalle;
  const claseMap = new Map<number, ClaseDetalle>(
    sourceClases.map((c) => [c.clase, c]),
  );
  return clasesDetalle.map((claseDetalle) => {
    const claseBase = claseMap.get(claseDetalle.clase);
    if (claseBase) {
      TIPOS_CLASE_DETALLE.forEach((tipo) => {
        if (claseDetalle.tipo == tipo) {
          if (tipo == 'swcodigo') {
            claseDetalle.codigo = claseBase.codigo;
            claseDetalle.disabledCodigo = !!claseBase.codigo;
          } else if (tipo == 'vreal') {
            claseDetalle[tipo] = claseBase[tipo];
          } else {
            claseDetalle[tipo] = claseBase[tipo];
          }
        }
      });
    }
    return {
      ...claseDetalle,
      observ: claseBase?.observ,
    };
  });
}
export function cleanClasesDetalle(clases: ClaseDetalle[], numite: number) {
  const keysToFormat: { [key: string]: string } = {
    ventero: 'ventero',
    vreal: 'vreal',
  };

  return clases.map((clase) => {
    const key = keysToFormat[clase.tipo];
    return key
      ? { ...clase, [key]: cleanNumber(clase[key]), numite }
      : { ...clase, numite };
  });
}