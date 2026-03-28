import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MdGenericoComponent, ButtonComponent, InputComponent, ToastService, handleModal, handleErrorsApi, AlertErrorService, AlertConfirmationService, TableUltimateComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { allMesesWithApertura, to } from 'shared-tsi';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { SaldosConciliacion } from '@contabilidad/conciliacion-bancaria/models/saldos-conciliacion.model';
import { RecursosService } from '@shared/data-access/recursos.service';
import { datatableSaldosBanco } from '@contabilidad/conciliacion-bancaria/utils/datatable-saldo-banco';
import { ConciliacionBancariaService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria.service';
import { firstValueFrom } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FORM_SALDO_BANCO } from '@contabilidad/conciliacion-bancaria/utils/config-form-saldo-banco';
import { mapSaldoBancoToSave } from '@contabilidad/conciliacion-bancaria/helpers/mapSaldoBancoToSave';
import { fadeInOut } from '@directive/animaciones/fade-animation';

@Component({
  selector: 'app-md-saldo-inicial-banco',
  imports: [MdGenericoComponent, ButtonComponent, DobleInputBuscarComponent, InputComponent, TableUltimateComponent],
  templateUrl: './md-saldo-inicial-banco.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations:[fadeInOut]
})

export class MdSaldoInicialBancoComponent {

  private readonly recursos = inject(RecursosService)
  private service = inject(ConciliacionBancariaService)
  private readonly toast = inject(ToastService)
  private readonly alertError = inject(AlertErrorService)
  private readonly alertConfirmation = inject(AlertConfirmationService)
  private readonly modalService = inject(NgbModal)

  title = 'Saldo inicial'
  wlabel = 100;
  padding = 'pb-2'
  mesesList = allMesesWithApertura
  header = datatableSaldosBanco
  sender: SaldosConciliacion = {
    periodo: this.recursos.getPeriodoActual(),
    mes: 0
  }
  cuentaList: PlanCuentas[] = []
  dataList = signal<SaldosConciliacion[]>([])
  haveData = computed(() => this.dataList().length > 0)

  async search() {
    const { cuenta, periodo, mes, disabledCuenta } = this.sender;
    if (!disabledCuenta) return
    const [error, result] = await to(firstValueFrom(this.service.getBalances(cuenta, periodo, mes)))
    if (error) {
      this.toast.warning('Advertencia', 'Error al obtener los saldos iniciales del banco')
      this.dataList.set([])
      return
    }
    this.dataList.set(result)
  }

  changeCuenta(disabled: boolean) {
    if (disabled) {
      this.search()
      return
    }
    this.dataList.set([])
  }

  async openSaldo(data?: SaldosConciliacion) {
    const { MdRegistroGenericoComponent } = await import('@shared/modals/general/features/md-registro-generico/md-registro-generico.component');
    const _modalRef = this.modalService.open(MdRegistroGenericoComponent, { size: 'sm' });
    const edit = !!data
    _modalRef.componentInstance.nameMantenimiento = 'Saldo inicial banco'
    _modalRef.componentInstance.inputs = FORM_SALDO_BANCO
    if (edit) {
      _modalRef.componentInstance.isUpdate.set(true)
      _modalRef.componentInstance.dataEdit = { ...data }
    }
    handleModal(_modalRef, (data) => this.saveUpdate(data, edit))
  }

  async saveUpdate(data: SaldosConciliacion, edit: boolean) {
    const { cuenta, periodo, mes } = this.sender;
    const sender = mapSaldoBancoToSave(data, cuenta, periodo, mes)
    const api = edit ? this.service.updateConciliacionSaldo(sender) : this.service.saveConciliacionSaldo(sender)

    const [error, _] = await to(firstValueFrom(api))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.toast.success('Éxito', `Se ${edit ? 'modificó' : 'guardó'} el saldo inicial del banco correctamente`)
    this.search()
  }

  async deleteRow(data: SaldosConciliacion) {
    const html = `¿Esta seguro de eliminar este saldo inicial?`
    const confirm = await this.alertConfirmation.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!confirm) return
    const { cuenta, periodo, mes } = data;
    const [error, _] = await to(firstValueFrom(this.service.deleteConciliacionSaldo(cuenta, periodo, mes)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.toast.success('Éxito', 'Se eliminó el saldo inicial del banco correctamente')
    this.search()
  }

}
