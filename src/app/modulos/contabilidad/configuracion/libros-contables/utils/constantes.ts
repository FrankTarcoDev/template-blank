

export const motivoLibroContableList = [
    { cod: 0, descri: 'Registro de Compras' },
    { cod: 1, descri: 'Caja chica' },
    { cod: 2, descri: 'Gastos de viaje' },
    { cod: 3, descri: 'Bancos' },
    { cod: 4, descri: 'Caja tienda' },
    { cod: 5, descri: 'Costeo de Importación' }
]

export const motivoLibroContableKeyList = {
    0: 'Registro de Compras',
    1: 'Caja chica',
    2: 'Gastos de viaje',
    3: 'Bancos',
    4: 'Caja tienda',
    5: 'Costeo de Importación'
}

export const tlibroClasesHelp = [
    { codigo: 1, descri: "Código Sunat " },
    { codigo: 2, descri: "Cuando contabiliza no genera destinos " },
    { codigo: 3, descri: "Visualizar Bancos " },
    { codigo: 4, descri: "Visualizar Caja chica " },
    { codigo: 5, descri: "Visualizar Cuentas por pagar - Documentos varios " },
    { codigo: 6, descri: "Imprimir cheque voucher " },
    { codigo: 7, descri: "Condición obligatoria banco " },
    { codigo: 8, descri: "Condición obligatoria referencia " },
    { codigo: 9, descri: "Condición obligatoria concepto " },
    { codigo: 10, descri: "Condición obligatoria girar a " },
    { codigo: 11, descri: "Generar correlativo de Banco automatico " },
    { codigo: 12, descri: "Visualizar Caja tienda " },
    { codigo: 13, descri: "Visualizar Cuentas por cobrar - Documentos varios " },
    { codigo: 14, descri: "Asignar correlativo de cheque banco " },
    { codigo: 15, descri: "Libro de cuentas por cobrar " },
    { codigo: 16, descri: "Visualiza Pla. cobranza-CxCobrar" },
    { codigo: 17, descri: "Visualiza Pla. pago a proveedores-CxPagar " },
    { codigo: 18, descri: "Visualiza Pla. documentos varios-CxPagar " },
    { codigo: 19, descri: "Visualiza Pla. canjes/refinanciaciones-CxPagar " },
    { codigo: 20, descri: "Visualiza en mantener asientos " },
    { codigo: 21, descri: "Visualiza en Rendiciones" }
];

export function getDescriClaseHelp(clase:number){
    const claseHelp = tlibroClasesHelp.find(c => c.codigo == clase)
    return claseHelp ? claseHelp.descri : ''
}

export const CODIGOS_LIBROS = [
    { codigo: '1', descri: "LIBRO CAJA Y BANCOS" },
    { codigo: '2', descri: "LIBRO DE INGRESOS Y GASTOS" },
    { codigo: '3', descri: "LIBRO DE INVENTARIOS Y BALANCES" },
    { codigo: '4', descri: "LIBRO DE RETENCIONES INCISOS E) Y F) DEL ARTICULO 34° DE LA LEY DEL IMPUESTO A LA RENTA" },
    { codigo: '5', descri: "LIBRO DIARIO" },
    { codigo: '6', descri: "LIBRO MAYOR" },
    { codigo: '7', descri: "REGISTRO DE ACTIVOS FIJOS" },
    { codigo: '8', descri: "REGISTRO DE COMPRAS" },
    { codigo: '9', descri: "REGISTRO DE CONSIGNACIONES" },
    { codigo: '10', descri: "REGISTRO DE COSTOS" },
    { codigo: '11', descri: "REGISTRO DE HUÉSPEDES" },
    { codigo: '12', descri: "REGISTRO DE INVENTARIO PERMANENTE EN UNIDADES FÍSICAS" },
    { codigo: '13', descri: "REGISTRO DE INVENTARIO PERMANENTE VALORIZADO" },
    { codigo: '14', descri: "REGISTRO DE VENTAS E INGRESOS" },
    { codigo: '15', descri: "REGISTRO DE VENTAS E INGRESOS - ARTÍCULO 23° RESOLUCIÓN DE SUPERINTENDENCIA N° 266-2004/SUNAT" },
    { codigo: '16', descri: "REGISTRO DEL RÉGIMEN DE PERCEPCIONES" },
    { codigo: '17', descri: "REGISTRO DEL RÉGIMEN DE RETENCIONES" },
    { codigo: '18', descri: "REGISTRO IVAP" },
    { codigo: '19', descri: "REGISTRO(S) AUXILIAR(ES) DE ADQUISICIONES - ARTÍCULO 8° RESOLUCIÓN DE SUPERINTENDENCIA N° 022-98/SUNAT" },
    { codigo: '20', descri: "REGISTRO(S) AUXILIAR(ES) DE ADQUISICIONES - INCISO A) PRIMER PÁRRAFO ARTÍCULO 5° RESOLUCIÓN DE SUPERINTENDENCIA N° 021-99/SUNAT" },
    { codigo: '21', descri: "REGISTRO(S) AUXILIAR(ES) DE ADQUISICIONES - INCISO A) PRIMER PÁRRAFO ARTÍCULO 5° RESOLUCIÓN DE SUPERINTENDENCIA N° 142-2001/SUNAT" },
    { codigo: '22', descri: "REGISTRO(S) AUXILIAR(ES) DE ADQUISICIONES - INCISO C) PRIMER PÁRRAFO ARTÍCULO 5° RESOLUCIÓN DE SUPERINTENDENCIA N° 256-2004/SUNAT" },
    { codigo: '23', descri: "REGISTRO(S) AUXILIAR(ES) DE ADQUISICIONES - INCISO A) PRIMER PÁRRAFO ARTÍCULO 5° RESOLUCIÓN DE SUPERINTENDENCIA N° 257-2004/SUNAT" },
    { codigo: '24', descri: "REGISTRO(S) AUXILIAR(ES) DE ADQUISICIONES - INCISO C) PRIMER PÁRRAFO ARTÍCULO 5° RESOLUCIÓN DE SUPERINTENDENCIA N° 258-2004/SUNAT" },
    { codigo: '25', descri: "REGISTRO(S) AUXILIAR(ES) DE ADQUISICIONES - INCISO A) PRIMER PÁRRAFO ARTÍCULO 5° RESOLUCIÓN DE SUPERINTENDENCIA N° 259-2004/SUNAT" },
    { codigo: '26', descri: "REGISTRO DE RETENCIONES ARTÍCULO 77-A DE LA LEY DEL IMPUESTO A LA RENTA" },
    { codigo: '27', descri: "LIBRO DE ACTAS DE LA EMPRESA INDIVIDUAL DE RESPONSABILIDAD LIMITADA" },
    { codigo: '28', descri: "LIBRO DE ACTAS DE LA JUNTA GENERAL DE ACCIONISTAS" },
    { codigo: '29', descri: "LIBRO DE ACTAS DEL DIRECTORIO" },
    { codigo: '30', descri: "LIBRO DE MATRÍCULA DE ACCIONES" },
    { codigo: '31', descri: "LIBRO DE PLANILLAS" }
];
