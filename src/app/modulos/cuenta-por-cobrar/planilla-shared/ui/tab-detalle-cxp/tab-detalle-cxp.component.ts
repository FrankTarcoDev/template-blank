import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, model, signal } from '@angular/core';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { DocPendienteCuentasPagar } from '@cuentas-cobrar/planilla-shared/modals/features/md-buscar-cuentas-cobrar/models/doc-pendiente.model';
import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { DetalleCuentaPagar } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { applyDetalleConfig } from '@cuentas-cobrar/planilla/cobranza/utils/planilla-cobranza-config';
import { procesarCxp } from '@cuentas-cobrar/planilla/cobranza/utils/planilla-cobranza-mappers';
import { datatableRegistroDetalleCxp } from '@cuentas-pagar/planilla/planilla-shared/utils/datatable-registros';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { SesionService } from 'core-tsi';
import { ButtonComponent, ToastService } from 'ng-components-tsi';
import { validaArray } from 'shared-tsi';
import { keyCxc, keyDetalle } from '../utils/constantes';

@Component({
  selector: 'app-tab-detalle-cxp',
  imports: [TableDetalleComponent,ButtonComponent],
  templateUrl: './tab-detalle-cxp.component.html',
  animations: [fadeInOut]
})
export class TabDetalleCxpComponent {
  private modalsCxcService = inject(ModalsCxcService)
  private decimalPipe = inject(DecimalPipe)
  private toast = inject(ToastService)
  private sesion = inject(SesionService)
  keyDocumento = input<keyCxc>(keyCxc.COBRANZA)
  isCobranza = computed(() => this.keyDocumento() === keyCxc.COBRANZA)
  dataPagar = model<DetalleCuentaPagar[]>([])
  contadorPagar = computed(() => this.dataPagar().length)
  dataSender = input<CabeceraPlanilla>(null)
  deleteItemsCxp = signal<number[]>([])
  tableHeaderCxp = datatableRegistroDetalleCxp
  monedaList = this.sesion.getMonedas()
  ngOnInit(): void {
    applyDetalleConfig(
      this.tableHeaderCxp,
      this.monedaList,
      this.decimalPipe,
      () => this.dataSender(),
      this.dataPagar
    );
  }
 openCxP() {
    const currentNumint = this.dataPagar().map(item => Number(item.numint ?? 0))
    this.modalsCxcService.openCxc('cxp', currentNumint, (result: DocPendienteCuentasPagar[]) => {
       if (validaArray(result)) {
        const lista: DetalleCuentaPagar[] = result.map((item, index) => procesarCxp(item, this.contadorPagar() + index, this.decimalPipe, this.dataSender))
        this.dataPagar.update(after => [...after, ...lista])
      }
    })
  }
  deleteCxp() {
    this.dataPagar.update(after => {
      const filtrar = after.filter((_cxc, index) => !this.deleteItemsCxp().includes(index))
      return filtrar.map((fil, index) => ({ ...fil, item: index + 1 }))
    })
    this.deleteItemsCxp.set([])
    this.toast.success('Exito', 'Se elimino correctamente')
  }
  openCargaRapida() {
     const detalleNumintList = new Set(this.dataPagar().map(item => Number(item.numint ?? 0)))
    this.modalsCxcService.openCargaRapida(this.keyDocumento(), keyDetalle.CXP,detalleNumintList, (result: any) => {
      if(validaArray(result)) {
        const lista: DetalleCuentaPagar[] = result.map((item, index) => procesarCxp(item, this.contadorPagar() + index, this.decimalPipe, this.dataSender))
        this.dataPagar.update(after => [...after, ...lista])
      }
    })
  }
}
