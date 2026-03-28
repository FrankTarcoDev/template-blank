import { formatFloat } from "shared-tsi";
import { DetalleDeposito } from "@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request";
import { CabeceraPlanilla, DetalleCuentaCobrar, DetalleCuentaPagar, PlanillaRequest } from "@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request";
import { crearFecha } from "@cuentas-cobrar/planilla/cobranza/utils/funciones";
import { RegisterPlanillaPagosStore } from "../features/register-planilla-pagos/store/register-planilla-pagos.store";

export function procesarCabeceraDetalle(
  store: RegisterPlanillaPagosStore,
) {
  const { periodo, mes, dia } = store.dataSender()
  const header: CabeceraPlanilla = {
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

  const depositos = cleanOperacion([...store.detalleOperaciones()], store.dataSender().concepto);
  const doc_cliente = cleanCobrar([...store.detalleCliente()], store.dataSender().concepto);
  const doc_proveedor = cleanPagar([...store.detalleProveedor()], store.dataSender().concepto);
  const sender: PlanillaRequest = {
    cabecera: header,
    depositos,
    doc_cliente,
    doc_proveedor
  }
  return sender
}

export function cleanPagar(data: DetalleCuentaPagar[], concep: string): DetalleCuentaPagar[] {
  return data.map(item => ({
    ...item,
    amorti: formatFloat(item.amorti),
    impor01: formatFloat(item.impor01),
    impor02: formatFloat(item.impor02),
    tcamb01: formatFloat(item.tipcam, 3),
    tcamb02: formatFloat(item.tipcam, 3),
    concep
  }));
}

export function cleanCobrar(data: DetalleCuentaCobrar[], concep: string): DetalleCuentaCobrar[] {
  return data.map(item => ({
    ...item,
    amorti: formatFloat(item.amorti),
    impor01: formatFloat(item.impor01),
    impor02: formatFloat(item.impor02),
    tcamb01: formatFloat(item.tipcam, 3),
    tcamb02: formatFloat(item.tipcam, 3),
    concep
  }));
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