import { Injectable, inject, WritableSignal } from '@angular/core'
import { DecimalPipe } from '@angular/common'
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model'
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model'
import { FactoresListComercial, FactoresListLogistica, HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'
import { formatearCamposDecimales, reiniciarIndices, syncTipinvMock } from '@shared/modulos/comercial-logistica/utils/funciones'
import { mockItems } from '@shared/modulos/comercial-logistica/utils/mock-data'
import { constosEspeciales, insertarArrayEnPenultimo, insertarEnPenultimo, } from 'shared-tsi'
import { AlertConfirmationService, AlertErrorService, CalcularTotales, handleSuccessApi, ToastService } from 'ng-components-tsi'
import { procesarDataDesdeDocOrigen, procesarDataDesdeDocPadre, procesarDataDesdeDocPadreOnlyDetalle } from '@shared/modulos/comercial-logistica/utils/genera-doc-relacion'
import { generarDataCalcular, generarDataCalcularSimple } from '@shared/modulos/comercial-logistica/helper/genera-data-calcular'
import { generarItemDetalleOfInput, generarItemDetalleOfModal } from '@shared/modulos/comercial-logistica/helper/genera-item-modal'
import { addItemModalResult } from '@shared/modals/comercial-logistica/helper/result-add-item'
import { NgbModal } from '@ng-bootstrap/ng-bootstrap'
import { ClaseDetalle } from '../features/md-clases-detalle/models/clase-detalle.model'
import { processClasesDetalle } from '../features/md-clases-detalle/utils/funciones'
import { ArticuloInputConfig, AddItemConfig, RegistroMasivoConfig, docsWithCodtitDefault, docsWithCodtitcomSearch } from '@shared/modulos/comercial-logistica/models/config-register'
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service'
import { syncCodalmMock } from '../../../modulos/comercial-logistica/utils/funciones';

@Injectable({
    providedIn: 'root'
})

export class RegisterComercialLogisticaService {

    private articuloService = inject(ArticuloService)

    private readonly modalService = inject(NgbModal)
    private readonly alertConfirmationService = inject(AlertConfirmationService)
    private readonly alertErrorService = inject(AlertErrorService)
    private readonly toast = inject(ToastService)
    private readonly decimalPipe = inject(DecimalPipe)

    handleSuccessNumint(res: DocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>, factores: FactoresListComercial | FactoresListLogistica) {
        const newDetalle = res.detalle.map(item => {
            const validateConsto = constosEspeciales.includes(item.consto)
            return {
                ...item, disabledcantid: validateConsto, disabledlargo: !validateConsto, disabledpiezas: !validateConsto,
                disabledacabado: true, disabledchasis: true, disablednrocarrete: true, disabledmotor: true
            }
        })
        let newArray = [...newDetalle, ...mockItems]
        newArray = formatearCamposDecimales(newArray, this.decimalPipe, factores.pipeCantidad, factores.pipePrecio)
        reiniciarIndices(newArray)
        detalle.set(newArray)
        return res
    }

    handleSuccessNumintSimple(res: DocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>) {
        const newDetalle = res.detalle.map(item => {
            const validateConsto = constosEspeciales.includes(item.consto)
            return {
                ...item, disabledcantid: validateConsto, disabledlargo: !validateConsto, disabledpiezas: !validateConsto,
                disabledacabado: true, disabledchasis: true, disablednrocarrete: true, disabledmotor: true
            }
        })
        let newArray = [...newDetalle, ...mockItems]
        reiniciarIndices(newArray)
        detalle.set(newArray)
        return res
    }

    handleSuccessNumintWithMateriales(res: DocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>, factores: FactoresListComercial | FactoresListLogistica, clasesDetalle: ClaseDetalle[]) {
        const detalleMap = res.detalle.map(item => {
            const validateConsto = constosEspeciales.includes(item.consto)
            const materialesInit = (item.materiales || []).map(mat => {
                const esEspecial = constosEspeciales.includes(mat.consto)
                return {
                    ...mat, disabledcantid: esEspecial,
                    disabledlargo: !esEspecial, disabledpiezas: !esEspecial, fstock: mat.fstockref, undmed: mat.codund
                }
            })
            return {
                ...item, disabledcantid: validateConsto, disabledlargo: !validateConsto, disabledpiezas: !validateConsto,
                disabledacabado: true, disabledchasis: true, disablednrocarrete: true, disabledmotor: true, materiales: materialesInit, clases: processClasesDetalle(item.clases, clasesDetalle)
            }
        })

        let newArray = [...detalleMap, ...mockItems]
        newArray = formatearCamposDecimales(newArray, this.decimalPipe, factores.pipeCantidad, factores.pipePrecio)
        reiniciarIndices(newArray)
        detalle.set(newArray)
        return res
    }

    handleErrorNumint(numint: number, documento: string) {
        const message = `No se pudo encontrar la información de ${documento}<br> N° <b>${numint ?? ''}</b>`
        this.alertErrorService.mostrarModalError(message)
    }

    handleReplicarRegistro(cantid: any, row: DetalleDocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>) {
        const index = detalle().findIndex(data => data.positi == row.positi)
        const clones = Array.from({ length: cantid }, () => ({ ...row }))
        detalle.update(data => {
            data.splice(index + 1, 0, ...clones)
            return data.map((item, i) => ({ ...item, positi: i + 1 }))
        })
    }

    handleRegisterItem(data: any, factores: FactoresListComercial | FactoresListLogistica, detalleSize: number, disabledExtra: boolean = true, clases?: ClaseDetalle[]): DetalleDocumentosCab {
        return generarItemDetalleOfModal(data, this.decimalPipe, factores.pipeCantidad, factores.pipePrecio, detalleSize, disabledExtra, clases)
    }

    handleRegistroMasivo(config: RegistroMasivoConfig) {
        const { data, detalle, factores, detalleSize, disabledExtra = true, addMock = false } = config
        const process = data.map(item => this.handleRegisterItem(item, factores, detalleSize, disabledExtra))
        detalle.update(olddata => {
            let newData = insertarArrayEnPenultimo(olddata, process)
            if (addMock) {
                const existeMock = newData.some(d => d.codart == '' && d.desart == 'Clic para ingresar articulo..')
                if (!existeMock) newData = [...newData, ...mockItems]
            }
            newData = formatearCamposDecimales(newData, this.decimalPipe, factores.pipeCantidad, factores.pipePrecio)
            reiniciarIndices(newData)
            return newData
        })
    }

    handleDocPadreGeneral(data: DocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>, factores: FactoresListComercial | FactoresListLogistica) {
        const { result, relation } = procesarDataDesdeDocPadre(data, detalle, this.decimalPipe, factores)
        const { ordenCompra, ...rest } = result
        return { rest, relation }
    }

    handleDocPadreDetalle(data: DetalleDocumentosCab[], detalle: WritableSignal<DetalleDocumentosCab[]>, factores: FactoresListComercial | FactoresListLogistica) {
        const { relation } = procesarDataDesdeDocPadreOnlyDetalle(data, detalle, this.decimalPipe, factores)
        const docFirst = data.find((d: any) => d.first == true)
        return { docFirst, relation }
    }

    handleDocOrigen(data: DocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>, factores: FactoresListComercial | FactoresListLogistica) {
        const { result, relation } = procesarDataDesdeDocOrigen(data, detalle, this.decimalPipe, factores)
        const { ordenCompra, ...rest } = result
        return { rest, relation }
    }

    handleArticuloInput(config: ArticuloInputConfig) {
        const { row, dataSender, detalle, factores, detalleSize, keyDocumento, disableExtra = true, includeAll = true } = config
        const sender = dataSender()
        const femisi = includeAll ? sender.femisi : null
        const tipcam = includeAll ? Number(sender.tipcam) : null
        const incigv = includeAll ? sender.incigv : null
        const codtit = docsWithCodtitDefault.includes(keyDocumento) ? 99999
            : docsWithCodtitcomSearch.includes(keyDocumento) ? sender.codtit ?? 99999 : sender.codtitcom ?? 99999
        this.articuloService.findArticuloByCodigoForItem(row.tipinv, row.codart, row.codalm, sender.codmon, femisi, tipcam, incigv, codtit, sender.codcli).subscribe({
            next: (res) => {
                this.toast.success('Éxito', 'Se agregó el articulo al detalle.')
                const newInsert = generarItemDetalleOfInput(res, row, this.decimalPipe, factores.pipeCantidad, factores.pipePrecio, detalleSize, keyDocumento, disableExtra)
                detalle.update((olddata) => {
                    let newData = insertarEnPenultimo(olddata, newInsert)
                    newData = formatearCamposDecimales(newData, this.decimalPipe, factores.pipeCantidad, factores.pipePrecio)
                    reiniciarIndices(newData)
                    newData.forEach(item => { if (item.positi == newData.length) item.codart = '' })
                    return newData
                })
            },
            error: () => { this.toast.error('Error', 'No se encontró el articulo.') }
        })
    }

    handleAddItem(config: AddItemConfig) {
        const { isOpenAdicionar, tipinv, codalm, dataSender, formulario, keyDocumento, detalle, factores, detalleSize, data, disabledExtra = true, includeAll = true } = config
        addItemModalResult(this.modalService, isOpenAdicionar,
            (ref) => {
                if (tipinv) {
                    const value = tipinv()
                    if (value) {
                        ref.changeInventario.set(true)
                        ref.sender.tipinv = value
                    }
                }
                if (codalm) {
                    const value = codalm()
                    if (value) {
                        ref.changeAlmacen.set(true)
                        ref.sender.codalm = value
                    }
                }
                ref.sender.codtit = docsWithCodtitDefault.includes(keyDocumento) ? 99999
                    : docsWithCodtitcomSearch.includes(keyDocumento) ? dataSender().codtitcom ?? 99999 : dataSender().codtit ?? 99999
                ref.sender.codmon = dataSender().codmon
                ref.sender.codpro = dataSender().codcli
                ref.sender.femisi = includeAll ? dataSender().femisi : null
                ref.sender.tipcam = includeAll ? dataSender().tipcam : null
                ref.sender.incigv = includeAll ? dataSender().incigv : null
                ref.idForm = formulario
                ref.keyDocumento = keyDocumento
                ref.enableGlosaExtendida = true
            },
            (data, close) => {
                if (data.positi) {
                    detalle.update(after => after.map(item => item.positi == data.positi ? this.handleRegisterItem(data, factores, detalleSize, disabledExtra) : item))
                    close()
                    return
                }
                detalle.update((olddata) => {
                    const result = this.handleRegisterItem(data, factores, detalleSize, disabledExtra)
                    let newData = insertarEnPenultimo(olddata, result)
                    newData = formatearCamposDecimales(newData, this.decimalPipe, factores.pipeCantidad, factores.pipePrecio)
                    reiniciarIndices(newData)
                    newData = syncTipinvMock(newData, data.tipinv)
                    return newData
                })
                if (tipinv) tipinv.set(data.tipinv)
                if (codalm) codalm.set(data.codalm)
            },
            data
        )
    }

    handleAlmacenDefectoChange(codalm: WritableSignal<number>, almacenesDefecto: WritableSignal<any[]>, detalle: WritableSignal<DetalleDocumentosCab[]>, event: { almacenDefecto: number }) {
        codalm.set(event.almacenDefecto)
        const almSelected = almacenesDefecto().find(alm => alm.codalm == event.almacenDefecto)
        if (almSelected) detalle.update(detalle => syncCodalmMock(detalle, event.almacenDefecto))
    }

    createDataCalcular(dataSender: WritableSignal<HeaderDataSender>, dataCalculo: WritableSignal<CalcularTotales[]>, withPeso = true, data?: any) {
        const { generaPercepcion, codperce, codmon, tipcam } = dataSender()
        const calculoData = generarDataCalcular(codmon, Number(tipcam), data, generaPercepcion, codperce, withPeso)
        dataCalculo.set(calculoData)
    }

    createDataCalcularSimple(dataSender: WritableSignal<HeaderDataSender>, dataCalculo: WritableSignal<CalcularTotales[]>, data?: any) {
        const { codmon, tipcam } = dataSender()
        const calculoData = generarDataCalcularSimple(codmon, Number(tipcam), data)
        dataCalculo.set(calculoData)
    }

    async confirmSave(isUpdate: () => boolean, documento: string) {
        const action = isUpdate() ? 'modificar' : 'guardar'
        return await this.alertConfirmationService.mostrarModalConfirmacion({ texto: `¿Está seguro de ${action} ${documento}?`, showTextarea: false })
    }

    async confirmToDo(texto: string) {
        return await this.alertConfirmationService.mostrarModalConfirmacion({ texto: `¿Está seguro de ${texto}?`, showTextarea: false })
    }

    handleRegisterDoc(res: any, dataSender: WritableSignal<HeaderDataSender>, isUpdate: () => boolean, factores: FactoresListComercial | FactoresListLogistica, clean: WritableSignal<boolean>,
        options: {
            documento: string
            imprimir?: (numint: number) => void
            returnFn: () => void
        }) {
        const { serie, numero, numint, message } = res
        const { mantenerDocumento } = dataSender()
        if (isUpdate()) {
            this.toast.success('Éxito', message)
            if (!mantenerDocumento) options.returnFn()
            return
        }
        const msg = `Se guardó ${options.documento} Nro. ${serie} - ${numero} Nro. Interno ${numint}`
        this.toast.success('Éxito', msg)
        if (factores.impresionAuto && options.imprimir) {
            options.imprimir(numint)
        }
        if (!mantenerDocumento) {
            options.returnFn()
        } else {
            clean.set(true)
        }
    }
}