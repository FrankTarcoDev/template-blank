import { LibrosContables } from "./constantes";

export const FORM_CABECERA_ASIENTO = {
    LIBRO: {
        title: 'Libro',
        key: 'libro',
        required: false,
        len: 10,
    },
    PERIODO: {
        title: 'Periodo',
        key: 'periodo',
        required: false,
        len: 4,
    },
    MES: {
        title: 'Mes',
        key: 'mes',
        required: false,
        len: 2,
    },
    DIA: {
        title: 'Dia',
        key: 'dia',
        required: true,
        len: 2,
    },
    MONEDA: {
        title: 'Moneda',
        key: 'moneda',
        required: true,
        len: 3,
    },
    CONCEPTO: {
        title: 'Concepto',
        key: 'concep',
        required: true,
        len: 120,
    },
    ASIENTO: {
        title: 'Asiento',
        key: 'asiento',
        required: false,
        len: 10,
    },
    TIPO_CAMBIO: {
        title: 'Tipo de cambio',
        key: 'tipcam',
        required: true,
        len: 10,
    },
    OPERACION: {
        title: 'Operación',
        key: 'referencia',
        required: false,
        len: 120,
    },
    BANCO: {
        title: 'Banco',
        key: 'codban',
        required: false,
        len: 10,
    },
    GIRAR_A: {
        title: 'Girar a',
        key: 'girara',
        required: false,
        len: 120,
    },
    UNIDAD_NEGOCIO: {
        title: 'Unidad de negocio',
        key: 'unidad_negocio',
        required: false,
        len: 10,
    },
    FLUJO_CAJA: {
        title: 'Flujo de caja',
        key: 'flujo_caja',
        required: false,
        len: 10,
    }
} as const;


// export function getFormCabeceraAsientoConfig(libro:string) {
//   const esApertura = libro == LibrosContables.ASIENTO_APERTURA;
//   return {
//     ...FORM_CABECERA_ASIENTO,
//     BANCO: {
//       ...FORM_CABECERA_ASIENTO.BANCO,
//       required: !esApertura,
//     }
//   } as const;
// }

