import { Component, computed, effect, inject, input, model, output, signal, TemplateRef, viewChild } from '@angular/core';
import { ConciliacionBancariaManagerService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria-manager.service';
import { checkItemTable } from '@contabilidad/conciliacion-bancaria/helpers/checkItemTable';
import { mapBankOperationsToUpdate } from '@contabilidad/conciliacion-bancaria/helpers/mapBankOperationsToUpdate';
import { IConsultaConciliacion } from '@contabilidad/conciliacion-bancaria/models/IConsultaConciliacion';
import { ImportaBankOperations } from '@contabilidad/conciliacion-bancaria/models/importa-banks-operations';
import { OperacionesBancarias } from '@contabilidad/conciliacion-bancaria/models/operaciones-bancarias.model';
import { OPCIONES_OPERACIONES } from '@contabilidad/conciliacion-bancaria/utils/constantes';
import { datatableOperacionesCB } from '@contabilidad/conciliacion-bancaria/utils/datatable';
import { DescargasContabilidadService } from '@contabilidad/shared/data-access/descargas-contabilidad.service';
import { ImportacionesContabilidadService } from '@contabilidad/shared/data-access/importaciones-contabilidad.service';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { TableUltimateComponent, DropdownMenuComponent, TableData, ButtonComponent, DropdownOption, AlertConfirmationService, handleErrorsApi, AlertErrorService, ToastService, CheckBoxComponent } from "ng-components-tsi";
import { firstValueFrom } from 'rxjs';
import { errorImpresion, to } from 'shared-tsi';

@Component({
  selector: 'app-tab-operaciones-bancarias',
  imports: [TableUltimateComponent, DropdownMenuComponent, ButtonComponent, CheckBoxComponent],
  templateUrl: './tab-operaciones-bancarias.component.html',
  styles: ``,
  animations:[fadeInOut]
})
export class TabOperacionesBancariasComponent {
  private importaciones = inject(ImportacionesContabilidadService)
  private manager = inject(ConciliacionBancariaManagerService)
  private descargasContabilidad = inject(DescargasContabilidadService)
  private impresionesContabilidad = inject(ImpresionesContabilidadService)
  private readonly alertConfirmation = inject(AlertConfirmationService)
  private readonly alertError = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  header = signal<TableData[]>(datatableOperacionesCB)
  dataList = input<OperacionesBancarias[]>([])
  haveData = computed(() => this.dataList().length > 0)

  search = model<IConsultaConciliacion>()
  reload = output<void>()
  checkOperations = viewChild<TemplateRef<any>>('checkOperations')

  checkItems = signal<Map<number, boolean>>(new Map())
  countCheck = computed(() => this.checkItems().size)

  opcionesDropdownImportacionFormato(): DropdownOption[] {
    return [
      { text: 'Descargar formato en blanco', icon: 'descargar', action: () => this.descargasContabilidad.downloadFormatBankOperations() },
      { text: 'Importar formato', icon: 'subir', action: () => null, upload: true, accept: '.xlsx', fileAction: (file: File) => this.confirmFile(file) }
    ]
  }

  opcionesDropdown(it: OperacionesBancarias): DropdownOption[] {
    return [
      { text: 'Imprimir asiento contabilizado', icon: 'imprimir', condition: !!it.m_asiento, action: () => this.impresionesContabilidad.printAsientoContabilizadoPDF(it.m_libro, it.m_periodo, it.m_mes, it.m_asiento) },
    ]
  }

  constructor() {
    effect(() => {
      if (this.checkOperations()) {
        this.setTable(this.checkOperations())
      }
    })
  }

  setTable = (check: TemplateRef<any>) => this.header.update(current => current.map(col => ({ ...col, template: col.fieldname == 'selected' ? check : null })))
  add = (item: number, checked: boolean) => checkItemTable(this.checkItems, item, checked)

  async save() {
    const items = mapBankOperationsToUpdate(this.dataList(), this.checkItems());
    const [error, _result] = await to(firstValueFrom(this.manager.markBankOperations(items)));
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.checkItems.set(new Map())
    this.toast.success('Exito', 'Operación realizada con éxito');
    this.reload.emit()
  }

  async openConfirm() {
    const html = `<div style='color: black; font-weight: 400; font-size: 16px;'>
            <h4 style='color: black;'><b>¿Seguro que desea iniciar la conciliación automatica?</b></h4>
            Este proceso reiniciara el check de todas las conciliaciones, y las contrastara con los movimientos contables registrados.
          </div>`
    const options = ['-- Seleccione --', OPCIONES_OPERACIONES.FECHA, OPCIONES_OPERACIONES.OPERACION]
    return await this.alertConfirmation.mostrarModalConfirmacion({ select: true, texto: html, opciones: options, showTextarea: false })
  }

  async conciliar() {
    const confirm = await this.openConfirm()
    if (!confirm) return
    const { cuenta, periodo, mes } = this.search()
    const [error, _result] = await to(firstValueFrom(this.manager.conciliarOperaciones(cuenta, periodo, mes, confirm)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.reload.emit()
  }

  mapFileToImportaBankOperations(file: File): ImportaBankOperations {
    const { cuenta, periodo, mes } = this.search()
    return {
      cuenta,
      periodo,
      mes,
      file,
      nombrearchivo: file.name
    }
  }

  async confirmFile(file: File) {
    const data = this.mapFileToImportaBankOperations(file)
    const confirm = await this.alertConfirmation.mostrarModalConfirmacion({ texto: `¿Está seguro de importar el archivo ${data.nombrearchivo}?`, showTextarea: false })
    if (!confirm) return
    const response = await this.importaciones.importBankOperations(data)
    if (!response.ok && response.error) errorImpresion(response.error, result => this.alertError.mostrarModalError(result))
    if (response.ok) {
      this.toast.success('Exito', 'Importación completada con exito');
      this.reload.emit()
    }
  }
}
