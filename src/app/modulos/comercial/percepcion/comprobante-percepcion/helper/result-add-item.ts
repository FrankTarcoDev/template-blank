import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { WritableSignal } from "@angular/core";;
import { MdAdicionarMasivoPercepcionComponent } from "../features/md-adicionar-masivo-percepcion/md-adicionar-masivo-percepcion.component";
import { DetallePercepcion } from "../models/comprobante-pecepcion.model";
import { configModal } from "ng-components-tsi";

export function addMasivoPercepcionModal(modal: NgbModal, detalle: WritableSignal<DetallePercepcion[]>, dataSender: () => any, onCalculate: () => void) {
    const _modalRef = modal.open(MdAdicionarMasivoPercepcionComponent, configModal('lg'))
    const ref = _modalRef.componentInstance
    const existingNumint = detalle().map(item => item.numintfac)
    ref.existingNumint.set(existingNumint)
    ref.sender.update(olddata => ({
        ...olddata,
        codcli: dataSender().codcli,
        descli: dataSender().descli
    }))
    _modalRef.result.then(
        (result: any[]) => {
            if (result && result.length > 0) {
                const currentLength = detalle().length
                const tcambio = +dataSender().tipcam.toString()
                const newDetails = result.map((doc, index) => {
                    const saldoafectoapercepcion = doc.saldoafectoapercepcion
                    const saldopercepcion = doc.saldopercepcion
                    const newDetail: DetallePercepcion = {
                        numite: currentLength + index + 1,
                        numint: doc.numint,
                        numintfac: doc.numintfac,
                        tdocum: doc.tipdoc?.toString(),
                        desdoc: doc.dtipdoc?.toString(),
                        serie: doc.series?.toString(),
                        numero: doc.numdoc?.toString(),
                        fdocum: doc.femisi?.toString(),
                        moneda: doc.tipmon?.toString(),
                        porper: doc.porpercep,
                        fcance: dataSender().femisi,
                        tipcam: tcambio,
                        pago: saldoafectoapercepcion,
                        pago01: 0,
                        pago02: 0,
                        percepcion: saldopercepcion,
                        percepcion01: 0,
                        percepcion02: 0,
                        saldo_percep: saldopercepcion
                    }
                    if (newDetail.moneda == 'PEN') {
                        newDetail.pago01 = saldoafectoapercepcion
                        newDetail.pago02 = saldoafectoapercepcion / tcambio
                        newDetail.percepcion01 = saldopercepcion
                        newDetail.percepcion02 = saldopercepcion / tcambio
                    } else {
                        newDetail.pago02 = saldoafectoapercepcion
                        newDetail.pago01 = saldoafectoapercepcion * tcambio
                        newDetail.percepcion02 = saldopercepcion
                        newDetail.percepcion01 = saldopercepcion * tcambio
                    }
                    return newDetail
                })
                detalle.update(olddata => [...olddata, ...newDetails])
                onCalculate()
            }
        }
    )
}
