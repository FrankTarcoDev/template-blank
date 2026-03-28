import { DocumentosVariosModal } from '@cuentas-pagar/planilla/planilla-shared/modals/models/documentos-varios-modal';
import { CabeceraPlanilla, DetalleDeposito } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request';
import { formatFloat } from 'shared-tsi';
import { CabeceraDocumentosVarios, DetalleDocumentosVarios, DocumentosVarios } from '../models/detalle-documentos-varios';
import { crearFecha } from '@cuentas-cobrar/planilla/cobranza/utils/funciones';
import { RegisterPlanillaDocVariosCargosStore } from '../features/register-planilla-documentos-varios-cargos/store/register-planilla-documentos-varios-cargo.store';

export function procesarCabeceraDetalle(
  store: RegisterPlanillaDocVariosCargosStore,
) {
  const { periodo, mes, dia } = store.dataSender()
  const header: CabeceraDocumentosVarios = {
    codflu: store.dataSender().codflu ?? null,
    codsuc: store.sesion.getSucursalSelected(),
    coduni: store.dataSender().coduni ?? null,
    concep: store.dataSender().concep,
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

  const documentos = mapDocumentoForSave([...store.detalleDocumentos()]);
  const operaciones = cleanOperacion([...store.detalleCargosAbonos()], store.dataSender().concep);;
  const sender: DocumentosVarios = {
    cabecera: header,
    documentos,
    operaciones
  }
  return sender
}

export function mapDocumentoForSave(
  documentos: DetalleDocumentosVarios[],
): DetalleDocumentosVarios[] {
  return documentos.map(({ item, disabledcodcli, disabledcodflu, disabledcoduni, bancoChequeDetalle, ...data }) => ({
    ...data,
    codacep: data.codcli,
    mediopago: data.tipcan,
    tipdep: data.tipcan,
    importe: formatFloat(data.importe),
    importemn: data.impor01,
    importeme: data.impor02,
    doc_codcli: data.codcli,
    doc_moneda: data.tipmon,
    doc_importe: data.importe,
    doc_femisi: data.femisi,
    doc_fvenci: data.fvenci,
  }));
}

export function procesarDocumento(
  row: DocumentosVariosModal,
  contadorDocumento: number,
  dataSender: () => CabeceraPlanilla,
): DetalleDocumentosVarios {
  const { tipmon, tipcam } = dataSender();
  let importeMN = 1 * row.importe;
  let importeME = row.importe / formatFloat(tipcam, 3);

  let tipcamMN = 1;
  let tipcamME = 1 / formatFloat(tipcam, 3);

  if (tipmon != 'PEN') {
    importeMN = row.importe * formatFloat(tipcam, 3);
    importeME = 1 * row.importe;
  }

  if (tipmon != 'PEN') {
    tipcamMN = formatFloat(tipcam, 3);
    tipcamME = 1;
  }
  const item = contadorDocumento + 1;
  return {
    ...row,
    tipodocu: `${row.tipo || ''} - ${row.docu || ''}`,
    item,
    tipcam: formatFloat(tipcam, 3),
    impor01: importeMN,
    impor02: importeME,
    tipmon: tipmon,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    fvenci: row.fecha || row.fvenci,
    codflu: dataSender().codflu,
    coduni: dataSender().coduni,
    desflu: dataSender().desflu,
    desuni: dataSender().desuni,
  };
}

export function cleanOperacion(data: DetalleDeposito[], concep: string): DetalleDeposito[] {
  return data.map(item => {
    const tcamb01 = item.tipmon == 'PEN' ? 1 : item.tipcam;
    const tcamb02 = item.tipmon == 'PEN' ? (1 / formatFloat(item.tipcam, 3)) : 1;
    return {
      ...item,
      impor01: formatFloat(item.impor01),
      impor02: formatFloat(item.impor02),
      deposito: formatFloat(item.deposito),
      tcamb01: formatFloat(tcamb01, 3),
      tcamb02: formatFloat(tcamb02, 3),
      concep,
      proyec: item.proyec,
      ...(item.tdocum == '20' && {
        retcodcli: item.codigo,
        retserie: item.serie,
        retnumero: item.numero
      })
    };
  });
}