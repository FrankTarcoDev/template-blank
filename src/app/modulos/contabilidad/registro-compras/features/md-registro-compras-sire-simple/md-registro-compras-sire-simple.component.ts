import { Component, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { InputComponent, MdGenericoComponent, PaginadorComponent, handleErrorsApi, ButtonComponent, DropdownMenuComponent, DropdownOption, AlertErrorService, ToastService } from 'ng-components-tsi';
import { RecursosStore } from '../register-registro-compras/store/recursos.store';
import { RegistroComprasResponse } from '@contabilidad/registro-compras/models/registro-compras-response';
import { UiRowRegistroComprasSireComponent } from "@contabilidad/registro-compras/ui/ui-row-registro-compras-sire/ui-row-registro-compras-sire.component";
import { allMesesObj, validarVacioAndNull } from 'shared-tsi';
import { INCLUYE_DETRACCION } from '@contabilidad/registro-compras/utils/constantes';
import { MdRegistroComprasSireSimpleStore } from './store/md-registro-compras-sire-simple.store';
import { MdRegistroComprasSireSimpleFacade } from './facade/md-registro-compras-sire-simple.facade';
import { FormsModule } from '@angular/forms';

export const SITUACIONES_COMPRA_SIRE = {
  'DESACTIVADO': 0,
  'ACTIVADO': 1
}

@Component({
  selector: 'app-md-registro-compras-sire-simple',
  imports: [MdGenericoComponent, PaginadorComponent, UiRowRegistroComprasSireComponent,
    InputComponent, DobleInputBuscarComponent, ButtonComponent, DropdownMenuComponent, FormsModule],
  templateUrl: './md-registro-compras-sire-simple.component.html',
  styleUrl: './md-registro-compras-sire-simple.component.scss',
  providers: [RecursosStore, MdRegistroComprasSireSimpleFacade, MdRegistroComprasSireSimpleStore]
})
export class MdRegistroComprasSireSimpleComponent {

  readonly rs = inject(RecursosStore)
  readonly alertError = inject(AlertErrorService)
  readonly store = inject(MdRegistroComprasSireSimpleStore)
  readonly facade = inject(MdRegistroComprasSireSimpleFacade)
  readonly toast = inject(ToastService)

  inputBys = viewChild<TemplateRef<any>>('inputBys')
  mapMeses = allMesesObj
  planilla = signal<string>(null)


  opcionesDropdown(data: RegistroComprasResponse): DropdownOption[] {
    return [
      { text: data.situac == 0 ? 'Activar' : 'Desactivar', icon: data.situac == 0 ? 'abrir_caja' : 'cerrar_caja', action: () => this.facade.inactive(data)},
      { text: 'Ver errores', icon: 'abrir_caja', condition: data.valid == false, action:() => this.alertError.mostrarModalError(data.errores.join('</br>')) },
      { text: 'Exclusión de comprobante', icon:'bajar'}
    ]
  }

  constructor() {
    effect(() => {
      if (this.inputBys()) {
        this.facade.setInit(this.planilla())
        this.facade.setHeader(this.inputBys())
      }
      if(this.planilla() && this.rs.recursosFinalize() && this.store.headerComplete()){
        this.load(this.planilla())
      }
    })
  }

  async load(planilla:string){
    // this.facade.setInit(planilla)
    const response = await this.facade.loadData()
    if(!response.ok)this.toast.warning('Advertencia','No se encontrarón resultados.')
  }

  showDetraccion(regimen: number) {
    if (!validarVacioAndNull(regimen)) return false
    return INCLUYE_DETRACCION.includes(+regimen)
  }

  disabledCheckRule = (row: RegistroComprasResponse) => row.situac == SITUACIONES_COMPRA_SIRE.DESACTIVADO || row.valid == false

  rowClass = (row: RegistroComprasResponse) => {
    return {
      'text-blue': row.situac == SITUACIONES_COMPRA_SIRE.DESACTIVADO,
      'text-error fw-bold': row.valid == false
    }
  }

  async save() {
    if(!this.store.canSave()) {
      this.toast.warning('Advertencia','No hay items válidos para guardar.')
      return
    }
    const response = await this.facade.save()
    if (!response.ok) handleErrorsApi(response.error, this.alertError)
  }

}
