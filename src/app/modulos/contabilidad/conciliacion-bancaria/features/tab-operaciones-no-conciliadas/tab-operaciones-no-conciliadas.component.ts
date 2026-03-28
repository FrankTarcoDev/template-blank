import { Component, computed, effect, inject, input, model, output, signal, TemplateRef, viewChild } from '@angular/core';
import { ConciliacionBancariaManagerService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria-manager.service';
import { checkItemTable } from '@contabilidad/conciliacion-bancaria/helpers/checkItemTable';
import { mapBankOperationsNoConciliadosToUpdate } from '@contabilidad/conciliacion-bancaria/helpers/mapBankOperationsNoConciliadasToUpdate';
import { IConsultaConciliacion } from '@contabilidad/conciliacion-bancaria/models/IConsultaConciliacion';
import { OperacionesBancarias } from '@contabilidad/conciliacion-bancaria/models/operaciones-bancarias.model';
import { datatableOperacionesNoConciliadasCB } from '@contabilidad/conciliacion-bancaria/utils/datatable';
import { CuentasPorLibroService } from '@contabilidad/configuracion/cuentas-x-libro/data-access/cuentas-por-libro.service';
import { MOTIVO_CUENTAS_POR_LIBRO } from '@contabilidad/configuracion/cuentas-x-libro/utils/constantes';
import { DescargasContabilidadService } from '@contabilidad/shared/data-access/descargas-contabilidad.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DropdownOption, TableData, ButtonComponent, TableUltimateComponent, AlertConfirmationService, handleResource, handleErrorsApi, AlertErrorService, ToastService, CheckBoxComponent, handleModalReturn } from 'ng-components-tsi';
import { firstValueFrom } from 'rxjs';
import { FACTORES, to } from 'shared-tsi';
import { DataConciliarContabilizar, MdConciliarContabilizarComponent } from '../md-conciliar-contabilizar/md-conciliar-contabilizar.component';
import { SesionService } from 'core-tsi';

@Component({
  selector: 'app-tab-operaciones-no-conciliadas',
  imports: [ButtonComponent, TableUltimateComponent, CheckBoxComponent],
  templateUrl: './tab-operaciones-no-conciliadas.component.html',
  styles: ``,
  animations:[fadeInOut]
})
export class TabOperacionesNoConciliadasComponent {
  private manager = inject(ConciliacionBancariaManagerService)

  private readonly alertError = inject(AlertErrorService)
  private readonly toast = inject(ToastService)
  private cuentaLibroService = inject(CuentasPorLibroService)
  private descargas = inject(DescargasContabilidadService)
  private readonly modalService = inject(NgbModal)
  private sesion = inject(SesionService)

  header = signal<TableData[]>(datatableOperacionesNoConciliadasCB)
  dataList = input<OperacionesBancarias[]>([])
  haveData = computed(() => this.dataList().length > 0)
  
  search = model<IConsultaConciliacion>()
  reload = output<void>()

  rxCuentas = handleResource(() => this.cuentaLibroService.findByMotivo(MOTIVO_CUENTAS_POR_LIBRO.CONCILIACION_AUTOMATICA))
  lstCuentas = computed(() => this.rxCuentas.value() ?? [])

  checkOperations = viewChild<TemplateRef<any>>('checkOperations')

  checkItems = signal<Map<number, boolean>>(new Map())
  countCheck = computed(() => this.checkItems().size)

  haveFlujoCaja = this.sesion.getFactorByKey(FACTORES.tieneFlujoDeCaja.key)

  constructor() {
    effect(() => {
      if (this.checkOperations()) {
        this.setTable(this.checkOperations())
      }
    })
  }

  setTable = (check: TemplateRef<any>) => this.header.update(current => current.map(col => ({ ...col, template: col.fieldname == 'selected_auto' ? check : null })))

  exportExcel = () => {
    const { cuenta, periodo, mes } = this.search()
    this.descargas.downloadFormatBankOperationsNoConciliadas(cuenta, periodo, mes)
  }

  opcionesDropdownImportacionFormato(): DropdownOption[] {
    return [
      { text: 'Descargar formato en blanco', icon: 'descargar', action: () => null },
      { text: 'Importar formato', icon: 'subir', action: () => null, upload: true, accept: '.xlsx', fileAction: (file: File) => null }
    ]
  }

  add = (item: number, checked: boolean) => checkItemTable(this.checkItems, item, checked)

  async save() {
    const items = mapBankOperationsNoConciliadosToUpdate(this.dataList(), this.checkItems());
    const [error, _result] = await to(firstValueFrom(this.manager.markBankOperations(items)));
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.checkItems.set(new Map())
    this.toast.success('Exito', 'Operación realizada con éxito');
    this.reload.emit()
  }

  async open() {
    const _modalref = this.modalService.open(MdConciliarContabilizarComponent, { centered: true, size: 'sm', backdrop: 'static' })
    _modalref.componentInstance.lstCuentas = [{cuenta:'', nombre: '-= Selecciona una cuenta =-'}, ...this.lstCuentas()]
    return handleModalReturn<DataConciliarContabilizar>(_modalref)
  }

  async account() {
    const confirm = await this.open()
    if (!confirm) return
    const { cuenta, codflu, coduni, proyec } = confirm
    if(this.haveFlujoCaja) {
      this.contabilizarFlujoCaja(cuenta, codflu, coduni, proyec)
      return
    }
    this.contabilizarNormal(cuenta)
  }

  async contabilizarNormal(cuentaDestino:string) {
    const { cuenta, periodo, mes } = this.search()
    const [error, _result] = await to(firstValueFrom(this.manager.contabilizarConciliar(cuenta, cuentaDestino, periodo, mes)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.toast.success('Exito', 'Se contabilizo correctamente')
    this.reload.emit()
  }

  async contabilizarFlujoCaja(cuentaDestino:string, codflu:number, coduni:number, proyec:string) {
    const { cuenta, periodo, mes } = this.search()
    const [error, _result] = await to(firstValueFrom(this.manager.contabilizarConciliarFlujoCaja(cuenta, cuentaDestino, periodo, mes, codflu, coduni, proyec)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.toast.success('Exito', 'Se contabilizo correctamente')
    this.reload.emit()
  }
}
