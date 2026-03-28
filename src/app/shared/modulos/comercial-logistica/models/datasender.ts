import { TransportistaModal } from "@shared/modals/comercial-logistica/features/md-add-edit-transportista/models/transportista-modal"
import { Anticipo, Clase, ComprobanteOrigen, DocumentoRelacion, Letra } from "./documentos-cab-auxiliares.model"
import { ReferenciaContable } from "@shared/models/detalle-documento/documento-response.model"

export class HeaderDataSender {
    serieReplicado?: string
    numdocReplicado?: number
    numeroReplicado?: number
    femisi?: string
    tipcam?: number | string
    incigv?: boolean
    monigv?: number | string
    codmot?: number
    serie?: string
    codcli?: string
    descli?: string
    dident?: string
    telef?: string
    razonc?: string
    direc?: string
    codtrans1?: number
    destrans1?: string
    codtrans2?: number
    destrans2?: string
    plaentreg?: string
    contacto?: string
    codigoContacto?: number
    emailcontacto?: string
    validez?: string
    codmon?: string
    refere?: string
    codenv?: number
    desenv?: string
    codven?: number
    condipag?: number
    observ?: string
    comentario?: string
    tident?: string
    simbolo?: string
    fechaOrdCompra?: string
    numeroOrdCompra?: string
    contactoOrdCompra?: string
    clases?: Clase[]
    fecter?: string
    fentreg?: string
    horapactada?: string
    tipdoc?: number
    comisi?: number
    disabledNumdoc?: boolean
    codtit?: number
    codtitcom?: number
    anticipos?: Anticipo[]
    transportista?: TransportistaModal
    codcob?: number
    descob?: string
    docayuda?: number
    docayudapv?: number
    documentorelacion?: DocumentoRelacion[]
    relacions?: DocumentoRelacion[]
    id?: string

    codigovehiculo?: number
    desveh?: string
    fordcom?: string
    almacenDestino?: number

    codPuntoPartida?: number
    codigoPuntoPartida?: number
    ubigeoPuntoPartida?: string
    direccionPuntoPartida?: string

    codLugarEntrega?: number
    codigoLugarEntrega?: number
    ubigeoLugarEntrega?: string
    direccionLugarEntrega?: string

    codperce?: string
    generaPercepcion?: boolean
    recargoConsumo?: boolean
    permiteAdicionaDetalle?: boolean
    obligaTransportista?: boolean

    obligaDocPadre?: boolean
    permiteCancelacionAutomatica?: boolean
    obligaClienteDisabled?: boolean = false
    obligaSerieDisabled?: boolean = false
    clase18DocPadreOrdenPedido?: string
    esDocPadreOrdenPedido?: boolean

    mantenerDocumento?: boolean
    factura?: string
    fecFactura?: string
    ordCompra?: string
    fecOrdCompra?: string
    gremision?: string
    fecGremision?: string
    situac?: string
    situacNombre?: string
    numero?: number

    destin?: number
    tiporegret?: string
    exoneradoIGV?: string
    area?: number
    referenciaContable?: ReferenciaContable
    proyec?: string
    glossext?: string
    permiteHerenciaDocOrigen?: boolean
    comprobanteOrigen?: ComprobanteOrigen
    diasLetras?: Letra[]
    esClienteExtranjero?: boolean
    flete?: number | null
    gasadu?: number | null
    seguro?: number | null
    swtrans?: number | null
    prevenRedondeo?: number | null
    tipdocPadre?: number

    plazoEntrega?: string
    contenedor?: string
    acuenta?: number
    almacenDefecto?: number
    showAlmacenDestino?: boolean
    validaObligaOcFacGuia?: boolean
    numint?: number
    periodo?: number
    tipinv?: number
    detalleBase64?: any
    clase52TipoTraslado?: string | null
    ubigeo?: string | null
    direccionManual?: any
    direc1?: string
}

export class DisabledList {
    serie?: boolean = true
    dident?: boolean = false
    telef?: boolean = false
    razonc?: boolean = false
    direc?: boolean = false
    alldirec?: boolean = false
    contac?: boolean = false
    allcontac?: boolean
    desenv?: boolean
    allVendedor?: boolean
    destrans1?: boolean
    destrans2?: boolean
    descub?: boolean
}

export class FactoresListComercial {
    precio?: number
    cantidad?: number
    descuentos?: number
    impresionAuto?: boolean
    pipePrecio?: string
    pipeCantidad?: string
    modificaItemsDocPadre?: boolean
    production?: boolean
    validaCostoTCambio?: boolean
    glosaExtendida?: boolean
    calidadColor?: boolean
    procesoFacturacion?: number
    diaAdicionalFEntregaOP?: number
    preguntaPorImpresionAgrupadaEnComercial?: boolean
    referenciaContable?: boolean
    incluyeFleteSeguroEnComprobanteExportacion?: boolean
    impresionDirectaCompVenta?: boolean
    permiteModificarVendedorComercial?: boolean
    facPermiteModItmsDocPadreProcesoComercial?: boolean
    decimalesComercialPrecio?: number
    decimalesComercialCantidad?: number
    igvVenta?: number
}

export class FactoresListLogistica {
    precio?: number
    cantidad?: number
    descuentos?: number
    impresionAuto?: boolean
    pipePrecio?: string
    pipeCantidad?: string
    production?: boolean
    validaCostoTCambio?: boolean
    glosaExtendida?: boolean
    calidadColor?: boolean
    preguntaPorImpresionAgrupadaEnComercial?: boolean
    referenciaContable?: boolean
    decimalesPrecio?: number
    decimalesCantidad?: number
    igvVenta?: number
    modificaItemsDocPadre?: boolean
}


