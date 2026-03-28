import { Component, computed, inject, input, model, signal } from '@angular/core';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { DetalleCuentaCobrar } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { datatableRegistroDetalleDocBanco } from '@cuentas-pagar/planilla/planilla-shared/utils/datatable-registros';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { AlertConfirmationService, ButtonComponent, DropdownMenuComponent, DropdownOption, ToastService } from 'ng-components-tsi';
import { FACTORES, validaArray } from 'shared-tsi';
import { keyDetalle } from '../utils/constantes';
import { PlanillaBancoTipo } from '@cuentas-cobrar/planilla-bancos/utils/constantes';
import { procesarDocBanco } from '@cuentas-cobrar/planilla-bancos/utils/planilla-bancos-mappers';
import { mapToDetalleDocumento, mapToLetra, mapToLetraFromDetalleLetra } from '../utils/mappers';
import { SesionService } from 'core-tsi';
import { DetalleLetra } from '@cuentas-cobrar/planilla/canjes-refinanciaciones/models/planilla-canjes.request';
import { getFecha } from '../utils/funciones';

@Component({
  selector: 'app-tab-detalle-documento-bancos',
  imports: [TableDetalleComponent,ButtonComponent,DropdownMenuComponent],
  templateUrl: './tab-detalle-documento-bancos.component.html'
})
export class TabDetalleDocumentoBancosComponent {
  private readonly modalsCxcService = inject(ModalsCxcService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)
  private readonly sesion = inject(SesionService)
  keyDocumento = input<PlanillaBancoTipo>(PlanillaBancoTipo.ENVIO_DOCUMENTOS)
  tableHeaderDocBanco = datatableRegistroDetalleDocBanco
  dataDocumento = model<DetalleCuentaCobrar[]>([])
  deleteItemsCxc = signal<number[]>([])
  contadorDocumento = computed(() => this.dataDocumento().length)
  dataSender = model<CabeceraPlanilla>(null)
  planillaTipo = PlanillaBancoTipo
  isDisabledActions = computed(() => this.keyDocumento() == PlanillaBancoTipo.RENOVACION && this.dataDocumento().length == 1)
  diasVencimiento = this.sesion.getFactores().diasVencimientoPlanillaRenovaciones || 0
  dataLetra = model<DetalleLetra[]>([])
  opcionesDropdownOperaciones(row: DetalleCuentaCobrar): DropdownOption[] {
      return [
        {
          icon: 'refresh',
          text: 'Renovar',
          condition: this.keyDocumento() == PlanillaBancoTipo.RENOVACION,
          action: () => this.openModalRenovar(row)
        },
        {
          icon: 'eliminar',
          text: 'Eliminar',
          condition: this.keyDocumento() != PlanillaBancoTipo.RENOVACION,
          action: () => this.deleteRegistro(row)
        }
      ]
  }
  openCargaRapida(multiple = false) {
    const keyDoc = this.resolveKeyDocumento();
    const keyDet = this.resolveKeyDetalle();
    const detalleNumintList = new Set(this.dataDocumento().map(item => Number(item.numint ?? 0)))
    this.modalsCxcService.openCargaRapida(keyDoc, multiple ? keyDet : keyDetalle.DOC_BANCO, detalleNumintList, (result: any) => {
      if(validaArray(result)) {
        const lista: DetalleCuentaCobrar[] = result.map((item, index) => procesarDocBanco(item, this.contadorDocumento() + index))
        this.dataDocumento.update(after => [...after, ...lista])
        if(PlanillaBancoTipo.RENOVACION == this.keyDocumento()) {
          const { periodo, mes, dia } = getFecha(result[0]?.fvenci)
          this.dataSender.update(state => ({
            ...state,
            periodo,
            mes,
            dia
          }))
        }
      }
    }, this.dataSender())
  }
  async deleteRegistro(row: DetalleCuentaCobrar) {
    const result = await this.alertConfirmationService.mostrarModalConfirmacion({texto: '¿Estas seguro de eliminar el registro?', showTextarea: false})
    if (result) {
      this.dataDocumento.update(after => {
        const filtrado = after.filter(col => col.item != row.item)
        return filtrado.map((fil, index) => ({ ...fil, item: index + 1 }))
      })
      this.toast.success('Exito', 'Se elimino correctamente')
    }
  }
  private resolveKeyDocumento(): PlanillaBancoTipo {
    if (this.keyDocumento() == PlanillaBancoTipo.RENOVACION) {
      return this.dataSender().libro == '12'
        ? PlanillaBancoTipo.RENOVACION_DESCUENTO
        : PlanillaBancoTipo.RENOVACION_COBRANZA;
    }
    return this.keyDocumento();
  }
  private resolveKeyDetalle(): keyDetalle {
    return this.keyDocumento() == PlanillaBancoTipo.RENOVACION
      ? keyDetalle.DOC_RENOVACION
      : keyDetalle.DOC_BANCO_VARIOS;
  }
  openModalRenovar(row: any) {
      const isEdit = this.dataLetra().length > 0
      const dataLetra =  isEdit ? {...this.dataLetra()[0], importe: row.doc_importe, doc_saldo: row.doc_saldo } : mapToLetra(row,this.diasVencimiento)
      this.modalsCxcService.openRenovarLetra(dataLetra,isEdit, (result) => {
        this.dataSender.update(state => ({
          ...state,
          moneda: result.tipmon
        }))
        this.dataLetra.set([mapToLetraFromDetalleLetra(result, this.dataSender().tipcam)])
        this.dataDocumento.set([mapToDetalleDocumento(this.dataDocumento()[0], result.importe)])
      })
  }
}
