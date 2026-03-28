import { DireccionEnvio, OrdenCompra } from "@shared/models/detalle-documento/documento-response.model"
import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender"
import { DocumentosCab } from "@shared/modulos/comercial-logistica/models/documento-cab.model"
import { SesionService } from "core-tsi"

export function generateSenderInventario(data: HeaderDataSender, sesion: SesionService, isImport: boolean = false): DocumentosCab {

  const direccionEnvio: DireccionEnvio = {
    codenv: data.codenv,
    direc1: data.desenv
  }

  const ordenCompra: OrdenCompra = {
    contacto: data.contactoOrdCompra ?? '',
    numero: data.numeroOrdCompra,
    fecha: data.fechaOrdCompra
  }

  const sender: DocumentosCab = {
    id_cia: null,
    numint: data.numint ?? 0,
    serie: data.serie,
    numero: data.numero ?? 0,
    codcli: sesion.getRuc(),
    tident: '06',
    dident: '',
    razonsocial: sesion.getSession().empresa,
    direccion: '',
    femisi: data.femisi,
    fentreg: data.femisi,
    codigoContacto: null,
    contacto: '',
    contactoEmail: '',
    plazoEntrega: '',
    validez: '',
    marcas: '',
    lugemi: 2,
    situac: 'A',
    situacNombre: '',
    id: 'I',
    codmot: data.codmot,
    incigv: false,
    porigv: 18,
    codven: 0,
    codalm: data.almacenDefecto,
    vendedor: '',
    codsuc: sesion.getSucursalSelected(),
    sucursal: '',
    moneda: data.codmon,
    fecter: data.femisi,
    tipcam: data.tipcam,
    codcpag: 1,
    condicionpago: '',
    coduser: sesion.getCodUser(),
    usuario: '',
    observacion: '',
    referencia: '',
    importeBruto: null,
    importe: null,
    codigotransportista: null,
    area: null,
    optipinv: data.tipinv,
    direccionEnvio,
    ordenCompra,
    ...(isImport && { detalleBase64: data.detalleBase64 })
  }
  return sender
}