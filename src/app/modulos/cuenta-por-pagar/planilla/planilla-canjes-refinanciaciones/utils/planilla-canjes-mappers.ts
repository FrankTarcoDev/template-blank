import { calcularImportesYTipoCambio } from '@cuentas-cobrar/planilla-shared/utils/funciones';
import { DetalleCuentaCobrar } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { cleanNumber, formatFloat } from 'shared-tsi';
import { RegisterPlanillaCanjesStore } from '../features/register-canjes-refinanciaciones/store/register-planilla-canjes.store';
import { crearFecha } from '@cuentas-cobrar/planilla/cobranza/utils/funciones';
import { cleanPagar } from '@cuentas-pagar/planilla/planilla-pago/utils/planilla-pagos-mapper-request';
import { CabeceraPlanilla, DetalleCuentaPagar } from "@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request";

export function procesarCabeceraDetalle(
  store: RegisterPlanillaCanjesStore,
) {
  const { periodo, mes, dia } = store.dataSender()
  const header: any = {
    codflu: store.dataSender().codflu ?? null,
    codsuc: store.sesion.getSucursalSelected(),
    coduni: store.dataSender().coduni ?? null,
    concep: store.dataSender().concepto,
    dia: store.dataSender().dia,
    factua: store.dataSender().femisi ?? crearFecha(periodo, mes, dia),
    fcreac: store.dataSender().femisi ?? crearFecha(periodo, mes, dia),
    femisi: store.dataSender().femisi ?? crearFecha(periodo, mes, dia),
    libro: store.dataSender().libro,
    mes: store.dataSender().mes,
    periodo: store.dataSender().periodo,
    secuencia: store.dataSender().asiento ? store.dataSender().asiento : null,
    situac: store.dataSender().situac,
    tipcam: +store.dataSender().tipcam,
    tipmon: store.dataSender().tipmon,
    uaprob: store.dataSender().uaprob,
  };

  const doc_proveedor = cleanPagar([...store.detalleProveedor()], store.dataSender().concep);
  const doc_letras = mapLetrasForSave(store.detalleLetras());
  const doc_cheques = mapChequesForSave(store.detalleOperaciones());
  const doc_notasContables = mapNotasContablesForSave(store.detalleNotasContables());
  const sender: any = {
    cabecera: header,
    doc_proveedor,
    doc_letras,
    doc_cheques,
    doc_notasContables
  }
  return sender
}

export function procesarLetra(
  row: any,
  contadorLetra: number,
  dataSender: () => CabeceraPlanilla,
  doc_proveedor?: DetalleCuentaPagar[]
): any {
  const { tipmon, tipcam } = dataSender();
  const { importeMN, importeME, tipcamMN, tipcamME } =
    calcularImportesYTipoCambio(row.importe, tipmon, tipcam);
  const item = contadorLetra + 1;
  const lastDocProveedor = doc_proveedor ? doc_proveedor[doc_proveedor.length - 1] : null;
  const codcli = row?.codcli || lastDocProveedor?.doc_codcli || null;
  const doc_razonc = row?.doc_razonc || lastDocProveedor?.doc_razonc || null;
  const refereValue = lastDocProveedor?.doc_serie
    ? `${lastDocProveedor?.doc_serie}-${lastDocProveedor?.doc_numero || ''}`
    : ' ';
  const refere = row?.refere || refereValue;
  const refere02 = row?.refere02 || refereValue;

  return {
    ...row,
    item,
    codcli,
    doc_razonc,
    refere,
    refere02,
    tipcam: formatFloat(tipcam, 3),
    impor01: importeMN,
    impor02: importeME,
    tipmon: tipmon,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    doc_moneda: tipmon,
    dh: 'H',
  };
}

export function procesarLetraDinamica(
  row: any,
  contadorLetra: number,
  dataSender: () => CabeceraPlanilla,
  doc_cliente: DetalleCuentaCobrar,
): any {
  const { tipmon, tipcam } = dataSender();
  const { tipcamMN, tipcamME } = calcularImportesYTipoCambio(
    row.importe,
    tipmon,
    tipcam,
  );
  const { doc_codcli, doc_razonc, doc_serie, doc_numero } = doc_cliente;
  const item = contadorLetra + 1;
  return {
    ...row,
    item,
    tipcam: formatFloat(tipcam, 3),
    importemn: row.impor01,
    importeme: row.impor02,
    tipmon: tipmon,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    doc_moneda: tipmon,
    dh: 'H',
    refere: row.referencia || `${doc_serie}-${doc_numero}`,
    codcli: doc_codcli,
    doc_razonc,
    codacep: doc_codcli,
    fvenci: row.fecha,
    doc_razonc_acep: doc_razonc
  };
}

export function procesarChequeCobranza(
  row: any,
  contadorCheque: number,
  dataSender: () => CabeceraPlanilla,
) {
  const { tipmon, tipcam } = dataSender();
  const importe = cleanNumber(row.importe) || 0;
  const { importeMN, importeME, tipcamMN, tipcamME } =
    calcularImportesYTipoCambio(importe, tipmon, tipcam);
  const item = contadorCheque + 1;
  return {
    ...row,
    item,
    importe,
    tipcam: formatFloat(tipcam, 3),
    impor01: importeMN,
    impor02: importeME,
    tipmon: tipmon,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    doc_moneda: tipmon,
    dh: 'H',
  };
}

export function procesarNotaContable(
  row: any,
  contadorCheque: number,
  dataSender: () => CabeceraPlanilla,
) {
  console.log('procesarNotaContable', row)
  const item = contadorCheque + 1;
  const { tipcam } = dataSender();
  return {
    ...row,
    item,
    impor01: row.importeMN,
    impor02: row.importeME,
    tipcam,
    dh: 'H'
  };
}

export function mapLetrasForSave(
  letras: any[]
): any[] {
  return letras.map(letra => {
    const { disabledcodacep, disabledcodcli, doc_moneda, aval01, aval02, desaval01, desaval02, ...rest } = letra;
    return {
    ...rest,
    doc_codcli: letra.codcli,
    fvenci: letra.fvenci,
    };
  });
}

export function mapNotasContablesForSave(
  notas: any[]
): any[] {
  return notas.map(nota => {
    const { disabledcodacep, disabledcodcli, ...rest } = nota;
    return {
    ...rest,
    doc_codcli: nota.codcli,
    };
  });
}

export function mapChequesForSave(cheques: any[]): any[] {
  return cheques.map(cheque => {
    const { disabledcodcli, ...rest } = cheque;
    return {
      ...rest,
      doc_codcli: cheque.codcli,
    };
  });
}