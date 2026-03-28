import { Component, inject, input, output } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, configModal, DropdownMenuComponent, handleErrorsApi, handleSuccessApi, TableAdvanceComponent, TableData, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ComisionesMensualesVendedorResponse } from '../../models/comisiones-mensuales-vendedor-response.model';
import { SesionService } from 'core-tsi';
import { FACTORES } from 'shared-tsi';
import { MdCambiarVendedorComponent } from '../md-cambiar-vendedor/md-cambiar-vendedor.component';
import { ComisionesMensualesVendedorFunciones, opcionesComisionesMensualesVendedor } from '../../helper/crear-opciones-menu-list';
import { ComisionesMensualesVendedorManagerService } from '../../data-access/comisiones-mensuales-vendedor-manager.service';
import { ImpresionesComercialService } from '../../../../shared/data-access/impresiones-comercial.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';

@Component({
  selector: 'app-data-comisiones-mensuales-vendedor',
  imports: [TableAdvanceComponent, DropdownMenuComponent],
  template: `
    <div>
      <app-table-advance [columns]="tableHeader()" [rows]="dataList()" [withFiltro]="true" [identifier]="['numint']"
          [altoContainer]="altoContainer()" (emitirCheck)="changeVerificado($event)"
          (emitirCheckCabecera)="changeVerificadoList($event)">
          <ng-template #customActions let-row>
              <app-dropdown-menu [options]="optionsDropdown(row)" />
          </ng-template>
      </app-table-advance>
  </div>
  `
})

export class DataComisionesMensualesVendedorComponent {

  private comisionesMensualesVendedorManagerService = inject(ComisionesMensualesVendedorManagerService)

  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly modalService = inject(NgbModal)
  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  dataList = input<ComisionesMensualesVendedorResponse[]>([])
  tableHeader = input<TableData[]>([])
  altoContainer = input<number>(250)

  emitRefresh = output<void>()

  factorImpresion = this.sesion.getFactorByKey(FACTORES.preguntaPorImpresionAgrupadaEnComercial.key)

  optionsDropdown = (row: ComisionesMensualesVendedorResponse) => {
    const funciones: ComisionesMensualesVendedorFunciones = {
      imprimir: (r) => this.printPDF(r),
      cambiarVendedor: (r) => this.changeVendedor(r),
      trazabilidad: (r) => this.modalsComercialLogisticaService.openTrazabilidad(r.numint),
      detalleDocumento: (r) => this.modalsComercialLogisticaService.openDetalleDocumento(r.numint)
    }
    return opcionesComisionesMensualesVendedor(row, funciones)
  }

  async printPDF(row: ComisionesMensualesVendedorResponse) {
    const { tipdoc, numint } = row
    const esFactura = tipdoc == 1
    const esBoleta = tipdoc == 3

    const ejecutarImpresion = (agrupado: boolean) => {
      if (esFactura) {
        return this.impresionesComercialService.printFormatAgrupadoFacturaPDF(3, numint, agrupado)
      }
      if (esBoleta) {
        return this.impresionesComercialService.printFormatAgrupadoBoletaPDF(3, numint, agrupado)
      }
      return this.impresionesComercialService.printFormatAgrupadoGeneralPDF(tipdoc, numint, agrupado)
    }
    if (!this.factorImpresion) {
      ejecutarImpresion(false)
      return
    }
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Desea imprimir formato agrupado?`,
      showTextarea: false,
      confirmar: 'Normal',
      cancelar: 'Agrupado'
    })
    ejecutarImpresion(!motivo)
  }

  verificar(numints: any) {
    this.comisionesMensualesVendedorManagerService.verifyDocumentos(numints).subscribe({
      next: () => { handleSuccessApi(this.toast, () => null, 'verificó') },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  desverificar(numints: any) {
    this.comisionesMensualesVendedorManagerService.unverifyDocumentos(numints).subscribe({
      next: () => { handleSuccessApi(this.toast, () => null, 'desverificó') },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  changeVerificado(result: any) {
    const sender = { numints: result.numint }
    result.check == 0 ? this.desverificar(sender) : this.verificar(sender)
  }

  changeVerificadoList(result: any) {
    const items = Array.isArray(result) ? result : Object.values(result).filter((item: any) => item.numint)
    const numintsString = items.map(item => item.numint).join(',')
    const sender = { numints: numintsString }
    result.todos == 'S' ? this.verificar(sender) : this.desverificar(sender)
  }

  changeVendedor(row: ComisionesMensualesVendedorResponse) {
    const _modal = this.modalService.open(MdCambiarVendedorComponent, configModal('md'))
    _modal.componentInstance.codvenactual.set(row.codven)
    _modal.result.then((result) => {
      let obj = { numint: row.numint, codven: result }
      this.comisionesMensualesVendedorManagerService.updateVendedor(obj).subscribe({
        next: () => { handleSuccessApi(this.toast, () => this.emitRefresh.emit(), 'ejecutó') },
        error: () => { }
      })
    }).catch(() => { })
  }
}