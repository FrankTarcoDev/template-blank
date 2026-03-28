import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, model, signal } from '@angular/core';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { DocPendienteCuentasCobrar } from '@cuentas-cobrar/planilla-shared/modals/features/md-buscar-cuentas-cobrar/models/doc-pendiente.model';
import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { DetalleCuentaCobrar } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { applyDetalleConfig } from '@cuentas-cobrar/planilla/cobranza/utils/planilla-cobranza-config';
import { procesarCxc } from '@cuentas-cobrar/planilla/cobranza/utils/planilla-cobranza-mappers';
import { datatableRegistroDetalleCxc } from '@cuentas-pagar/planilla/planilla-shared/utils/datatable-registros';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { SesionService } from 'core-tsi';
import { ButtonComponent, ToastService } from 'ng-components-tsi';
import { validaArray } from 'shared-tsi';
import { keyCxc, keyDetalle } from '../utils/constantes';

@Component({
  selector: 'app-tab-detalle-cxc',
  imports: [TableDetalleComponent,ButtonComponent],
  templateUrl: './tab-detalle-cxc.component.html',
  animations: [fadeInOut]
})
export class TabDetalleCxcComponent {
  private modalsCxcService = inject(ModalsCxcService)
  private decimalPipe = inject(DecimalPipe)
  private toast = inject(ToastService)
  private sesion = inject(SesionService)
  keyDocumento = input<keyCxc>(keyCxc.COBRANZA)
  isCobranza = computed(() => this.keyDocumento() === keyCxc.COBRANZA)
  tableHeaderCxc = datatableRegistroDetalleCxc
  dataCobrar = model<DetalleCuentaCobrar[]>([])
  deleteItemsCxc = signal<number[]>([])
  contadorCobrar = computed(() => this.dataCobrar().length)
  dataSender = input<CabeceraPlanilla>(null)
  monedaList = this.sesion.getMonedas()
  ngOnInit(): void {
    applyDetalleConfig(
      this.tableHeaderCxc,
      this.monedaList,
      this.decimalPipe,
      () => this.dataSender(),
      this.dataCobrar
    );
  }
  deleteCxc() {
    this.dataCobrar.update(after => {
      const filtrar = after.filter((_cxc, index) => !this.deleteItemsCxc().includes(index))
      return filtrar.map((fil, index) => ({ ...fil, item: index + 1 }))
    })
    this.deleteItemsCxc.set([])
    this.toast.success('Exito', 'Se elimino correctamente')
  }
  openCxc() {
    const currentNumint = this.dataCobrar().map(item => Number(item.numint ?? 0))
    this.modalsCxcService.openCxc('cxc', currentNumint, (result: DocPendienteCuentasCobrar[]) => {
        if (validaArray(result)) {
        const lista: DetalleCuentaCobrar[] = result.map((item, index) => procesarCxc(item, this.contadorCobrar() + index, this.decimalPipe, this.dataSender))
        this.dataCobrar.update(after => [...after, ...lista])
      }
    })
  }
  openCargaRapida() {
    const detalleNumintList = new Set(this.dataCobrar().map(item => Number(item.numint ?? 0)))
    this.modalsCxcService.openCargaRapida(this.keyDocumento(), keyDetalle.CXC,detalleNumintList, (result: any) => {
      if(validaArray(result)) {
        const lista: DetalleCuentaCobrar[] = result.map((item, index) => procesarCxc(item, this.contadorCobrar() + index, this.decimalPipe, this.dataSender))
        this.dataCobrar.update(after => [...after, ...lista])
      }
    })
  }
}
