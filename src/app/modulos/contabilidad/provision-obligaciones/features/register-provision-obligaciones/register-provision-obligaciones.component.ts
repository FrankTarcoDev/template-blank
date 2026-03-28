import { Component, effect, inject, input } from '@angular/core';
import { CabeceraDocumentoPlanillaComponent } from "@cuentas-pagar/planilla/planilla-shared/ui/cabecera-documento-planilla.component/cabecera-documento-planilla.component";
import { AlertConfirmationService, ButtonComponent, TableUltimateComponent, DropdownMenuComponent, DropdownOption, ToastService, handleErrorsApi, AlertErrorService, showError } from "ng-components-tsi";
import { RegisterProvisionObligacionesStore } from './store/register-provision-obligaciones.store';
import { RegisterProvisionObligacionesFacade } from './facade/register-provision-obligaciones.facade';
import { Location } from '@angular/common';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { DetalleProvisionObligacionesRequest } from '@contabilidad/provision-obligaciones/models/provision-obligaciones.request';
import { STATUS_MODAL } from '@shared/utils/constantes-modal';
import { keyCxp } from '@cuentas-pagar/planilla/planilla-shared/utils/constantes';

@Component({
  selector: 'app-register-provision-obligaciones',
  imports: [CabeceraDocumentoPlanillaComponent, ButtonComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './register-provision-obligaciones.component.html',
  styles: ``,
  animations: [fadeInOut],
  providers: [RegisterProvisionObligacionesStore, RegisterProvisionObligacionesFacade]
})
export default class RegisterProvisionObligacionesComponent {

  readonly store = inject(RegisterProvisionObligacionesStore)
  readonly facade = inject(RegisterProvisionObligacionesFacade)
  private readonly location = inject(Location)
  private readonly alertConfirm = inject(AlertConfirmationService)
  private readonly alertError = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  usecase = keyCxp.PLANILLA_PROVISION_OBLIGACIONES
  planilla = input<string>()

  constructor() {
    effect(() => {
      const planilla = this.planilla()
      if (!planilla) return
      this.loadData(planilla)
    })
  }

  opcionesDropdownDetalle(data: DetalleProvisionObligacionesRequest): DropdownOption[] {
    return [
      { text: 'Modificar', icon: 'editar', action: () => this.openModal(data) },
      { text: 'Eliminar', icon: 'eliminar', action: () => this.deleteItem(data) }
    ]
  }

  opcionesDropdownImportacion(): DropdownOption[] {
    return [
      { text: 'Descargar formato en blanco', icon: 'descargar', action: () => this.facade.downloadFormatBlank() },
      { text: 'Importar detalle', icon: 'subir', action: () => null, upload: true, accept: '.xlsx', condition: this.store.countDetails() < 1, fileAction: (file: File) => this.importProvision(file) }
    ]
  }

  back = () => this.location.back()

  async loadData(planilla: string) {
    const response = await this.facade.loadData(planilla)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
  }

  openModal(data?: DetalleProvisionObligacionesRequest) {
    this.facade.openNuevo(data)
  }

  deleteItem = async (data: DetalleProvisionObligacionesRequest) => {
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: '¿Está seguro que desea eliminar?' })
    if (!confirm) return
    this.facade.delete(data)
  }

  async importProvision(file: File) {
    const response = await this.facade.importProvision(file)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Éxito', 'El detalle se importó correctamente.')
  }

  hasErrors = () => {
    const error = this.facade.hasErrors()
    if (error) return showError(this.toast, error)
    return true
  }

  async save() {
    if (!this.hasErrors()) return
    const response = await this.facade.save()
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Éxito', response.message)
  }

  async account() {
    if (!this.hasErrors()) return
    const response = await this.facade.account()
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Éxito', 'La provisión de obligaciones se contabilizó correctamente.')
    this.back()
  }

  async approbe() {
    const response = await this.facade.approbe()
    if (response.status == STATUS_MODAL.ERROR) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    if (response.status == STATUS_MODAL.DISAPPROBED) {
      this.back()
    }
  }
}
