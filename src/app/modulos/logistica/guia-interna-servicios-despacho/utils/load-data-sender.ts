import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { fechaActual, FACTORES } from 'shared-tsi';
import { extraerHora } from '@shared/modulos/comercial-logistica/utils/funciones';
import { LoadDataOptions } from 'modulos/logistica/shared/models/load-data.model';

export function LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO(dataSender: HeaderDataSender, doc: DocumentosCab | null, options: LoadDataOptions = {}): HeaderDataSender {

    const { changeClases = true, isDocPadre = false, res = null, isUpdate = false, recursos = null, sesion = null, clienteStoreService = null } = options

    if (!dataSender) return dataSender

    const updatedData = {
        ...dataSender,
        codcli: doc?.codcli ?? null,
        descli: doc?.razonsocial ?? res?.razonc ?? null,
        condipag: doc?.codcpag ?? null,
        codtrans1: isDocPadre ? dataSender.codtrans1 : (doc?.codigotransportista1 ?? doc?.codtra ?? null),
        codtrans2: doc?.codigotransportista2 ?? doc?.codtec ?? null,
        codmot: isUpdate ? (doc?.codmot ?? null) : dataSender.codmot,
        codven: doc?.codven ?? res?.codven ?? null,
        comentario: doc?.presen ?? doc?.comentario ?? null,
        ...(doc?.contactoEmail ? { emailcontacto: doc?.contactoEmail } : {}),
        ...(doc?.contacto ? { contacto: doc?.contacto } : {}),
        ...(doc?.codigoContacto ? { codigoContacto: doc?.codigoContacto } : {}),
        dident: doc?.dident ?? res?.dident ?? null,
        razonc: doc?.razonsocial ?? doc?.razonc ?? res?.razonc ?? null,
        direc: doc?.direccion ?? doc?.direc ?? res?.direc1 ?? clienteStoreService?.direcGeneralList()?.[0] ?? null,
        codenv: doc?.direccionEnvio?.codenv ?? doc?.codenv ?? null,
        desenv: doc?.direccionEnvio?.direc1 ?? doc?.direccion ?? null,
        femisi: isUpdate ? doc?.femisi ?? null : dataSender.femisi,
        fentreg: isDocPadre ? fechaActual : doc?.fentreg ?? null,
        horapactada: doc?.horapactada ? extraerHora(doc?.horapactada) : null,
        incigv: doc?.incigv ?? null,
        codmon: doc?.moneda ?? 'PEN',
        observ: doc?.observ ?? doc?.observacion ?? doc?.obscab ?? null,
        plaentreg: doc?.plazoEntrega ?? doc?.plaent ?? null,
        monigv: doc?.porigv ? Number(doc.porigv) : sesion?.getFactorByKey(FACTORES.valorDeIGVEnVenta.key),
        refere: doc?.numped ?? doc?.referencia ?? null,
        serie: isUpdate ? (doc?.serie ?? doc?.series ?? null) : dataSender.serie,
        tident: doc?.tident ?? res?.tident ?? null,
        tipcam: doc?.tipcam ?? null,
        validez: doc?.valide ?? doc?.validez ?? null,
        clases: changeClases ? (doc?.clases ?? null) : dataSender.clases,
        fechaOrdCompra: doc?.ordenCompra?.fecha ?? null,
        numeroOrdCompra: doc?.ordenCompra?.numero ?? null,
        contactoOrdCompra: doc?.ordenCompra?.contacto ?? null,
        serieReplicado: doc?.series ?? null,
        numeroReplicado: doc?.numdoc ?? null,
        codcob: doc?.codcob ?? null,
        descob: doc?.descob ?? null,
        factura: doc?.facpro ?? doc?.factura ?? null,
        fecFactura: isDocPadre ? (doc?.fecFactura ?? doc?.ffacpro ?? fechaActual) : doc?.ffacpro ?? null,
        codigovehiculo: doc?.codigovehiculo ?? null,
        area: doc?.area ?? doc?.codarea ?? recursos?.areas?.[0]?.codarea ?? null,
        destin: doc?.destin ?? 1,
        contenedor: doc?.numdue ?? null,
        referenciaContable: {
            codcli: doc?.referenciaContable?.codcli ?? null,
            codenv: doc?.referenciaContable?.codenv ?? null,
            codtra: doc?.referenciaContable?.codtra ?? null,
            codveh: doc?.referenciaContable?.codveh ?? null
        },
        ordCompra: doc?.ordCompra ?? null,
        fecOrdCompra: doc?.fecOrdCompra ?? fechaActual,
        gremision: doc?.gremision ?? doc?.guipro ?? null,
        fecGremision: doc?.fecGremision ?? doc?.fguipro ?? fechaActual,
        ubigeoLugarEntrega: doc?.ubigeoLugarEntrega ?? null,
        direccionLugarEntrega: doc?.direccionLugarEntrega ?? null
    }
    return updatedData
}