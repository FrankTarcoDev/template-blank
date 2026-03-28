import { TransportistaModal } from "@shared/modals/comercial-logistica/features/md-add-edit-transportista/models/transportista-modal"
import { cleanClasesDetalle } from "@shared/modals/comercial-logistica/features/md-clases-detalle/utils/funciones"
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model"
import { DireccionEnvio, OrdenCompra } from "@shared/models/detalle-documento/documento-response.model"
import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender"
import { DocumentosCab } from "@shared/modulos/comercial-logistica/models/documento-cab.model"
import { SesionService } from "core-tsi"
import { cleanNumber, validaArray } from "shared-tsi"

export function generateSenderComercial(data: HeaderDataSender, detalle: DetalleDocumentosCab[], sesion: SesionService, isRecotizar: boolean = false, isAnticipo: boolean = false): DocumentosCab {

  const direccionEnvio: DireccionEnvio = {
    codenv: data.codenv,
    direc1: data.direc1,
    desenv: data.desenv,
    ...(data.ubigeo && { ubigeo: data.ubigeo })
  }

  const ordenCompra: OrdenCompra = {
    contacto: data.contactoOrdCompra,
    numero: data.numeroOrdCompra,
    fecha: data.fechaOrdCompra
  }

  const transportista: TransportistaModal | null = data.transportista
    ? {
      destra: data.transportista.destra,
      ruc: data.transportista.ruc,
      telef1: data.transportista.telef1,
      certif: data.transportista.certif,
      desveh: data.transportista.desveh,
      tipo: data.transportista.tipo,
      marca: data.transportista.marca,
      placa: data.transportista.placa,
      placaalt: data.transportista.placaalt,
      chofer: data.transportista.chofer,
      chofer_apell: data.transportista.chofer_apell,
      chofer_tident: data.transportista.chofer_tident,
      chofer_dident: data.transportista.chofer_dident,
      licenc: data.transportista.licenc,
      indclientrans: data.transportista.indclientrans,
      modalidad: data.transportista.modalidad,
    }
    : null

  const sender: DocumentosCab = {
    codcli: data.codcli,
    codcpag: data.condipag,
    codigoContacto: data.codigoContacto,
    codigotransportista1: data.codtrans1,
    codigotransportista2: data.codtrans2,
    codmot: data.codmot,
    codsuc: sesion.getSucursalSelected(),
    coduser: sesion.getCodUser(),
    codven: data.codven,
    comentario: data.comentario,
    contacto: data.contacto,
    contactoEmail: data.emailcontacto,
    detalle: extraerLimpiarDetalle(detalle,isAnticipo),
    dident: data.dident,
    direccion: data.direc,
    direccionEnvio,
    fecter: data.femisi,
    femisi: data.femisi,
    fentreg: data.fentreg,
    horapactada: crearHoraPactada(data),
    id: data.id ?? 'S',
    incigv: data.incigv,
    lugemi: 2,
    marcas: data.telef,
    moneda: data.codmon,
    numero: data.numero ?? 0,
    numint: 0,
    observacion: data.observ,
    ordenCompra: ordenCompra,
    plazoEntrega: data.plaentreg,
    porigv: Number(data.monigv),
    razonsocial: data.razonc,
    referencia: data.refere,
    serie: data.serie,
    situac: data.situac ?? 'A',
    tident: data.tident,
    tipcam: data.tipcam,
    validez: data.validez,
    clases: data.clases,
    comisi: data.comisi,
    anticipos: data.anticipos,
    numdocReplicado: isRecotizar ? (data.numdocReplicado || data.numeroReplicado) : null,
    serieReplicado: isRecotizar ? data.serieReplicado : null,
    documentorelacion: data.documentorelacion ?? null,
    opnumdoc: data.documentorelacion?.[0]?.numintre ?? null,
    factura: data.factura,
    fecFactura: data.fecFactura,
    direccpuntopartida: data.direccionPuntoPartida,
    ubigeopuntopartida: data.ubigeoPuntoPartida,
    almacenDestino: data.almacenDestino,
    codigopuntopartida: data.codigoPuntoPartida,
    fordcom: data.fordcom,
    codigovehiculo: data.codigovehiculo,
    ...(transportista && { transportista }),
    area: data.area,
    destin: data.destin,
    acuenta: data.acuenta ?? 0,
    proyec: data?.proyec,
    glossext: data?.glossext,
    prevenRedondeo: data?.prevenRedondeo ?? 0,
    diasLetras: data?.tipdoc == 1 || data?.tipdoc == 7 ? data?.diasLetras : [],
    ...((data?.tipdoc == 7 || data?.tipdoc == 8) && { comprobanteOrigen: data?.comprobanteOrigen }),
    ...(data?.esClienteExtranjero && {
      flete: data?.flete,
      gasadu: data?.gasadu,
      seguro: data?.seguro,
      swtrans: data?.swtrans,
    }),
    relacions: data.relacions ?? null,
  }
  return sender
}

function crearHoraPactada(data: HeaderDataSender) {
  const { fentreg, horapactada } = data
  const horaActual = new Date()
    .toTimeString()
    .slice(0, 5)
  const hora = horapactada ?? horaActual
  return `${fentreg}${`T${hora}:00`}`
}

function extraerLimpiarDetalle(detalle: DetalleDocumentosCab[],isAnticipo: boolean = false) {
  const detalleFiltrado = isAnticipo ? detalle : detalle.slice(0, -1);
  return detalleFiltrado
    .map((de) => ({
      ...de,
      cantid: cleanNumber(de.cantid),
      preuni: cleanNumber(de.preuni),
      tipcam: cleanNumber(de.tipcam),
      stock: cleanNumber(de.stock),
      costo: cleanNumber(de.costo),
      total: cleanNumber(de.total),
      undmed: de.undmed ?? de.codund,
      materiales: de.materiales
        ?.slice(0, -1)
        .map((mat) => ({
          ...mat,
          cantid: cleanNumber(mat.cantid),
          preuni: cleanNumber(mat.preuni),
          pordes1: cleanNumber(mat.pordes1),
          pordes2: cleanNumber(mat.pordes2),
          pordes3: cleanNumber(mat.pordes3),
          pordes4: cleanNumber(mat.pordes4),
          stock: cleanNumber(mat.stock),
          consto: cleanNumber(mat.consto),
          undmed: mat.undmed ?? de.codund
        })),
        ...(validaArray(de.clases) && { clases: cleanClasesDetalle(de.clases, de.positi)})
    }))
}
