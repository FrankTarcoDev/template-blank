import { Component, inject } from '@angular/core';
import { AlertErrorService, ButtonComponent, handleErrorsApi, HeaderComponent, InputComponent, NavTabsComponent, TabItemComponent, DropdownMenuComponent, DropdownOption, ToastService } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { MainConciliacionBancariaStore } from './store/main-conciliacon-bancaria.store';
import { MainConciliacionBancariaFacade } from './facade/main-conciliacion-bancaria.facade';
import { FormsModule } from '@angular/forms';
import { TabMovimientosComponent } from '../tab-movimientos/tab-movimientos.component';
import { TabOperacionesBancariasComponent } from '../tab-operaciones-bancarias/tab-operaciones-bancarias.component';
import { TabMovimientosNoRegistradosComponent } from '../tab-movimientos-no-registrados/tab-movimientos-no-registrados.component';
import { TabOperacionesNoConciliadasComponent } from "../tab-operaciones-no-conciliadas/tab-operaciones-no-conciliadas.component";
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { DescargasContabilidadService } from '@contabilidad/shared/data-access/descargas-contabilidad.service';

@Component({
  selector: 'app-main-conciliacion-bancaria',
  imports: [ButtonComponent, HeaderComponent, DobleInputBuscarComponent, InputComponent, FormsModule, NavTabsComponent, TabItemComponent, TabMovimientosComponent, TabOperacionesBancariasComponent, TabMovimientosNoRegistradosComponent, TabOperacionesNoConciliadasComponent, DropdownMenuComponent],
  templateUrl: './main-conciliacion-bancaria.component.html',
  styles: ``,
  providers: [MainConciliacionBancariaStore, MainConciliacionBancariaFacade],
  animations: [fadeInOut]
})
export default class MainConciliacionBancariaComponent {

  readonly store = inject(MainConciliacionBancariaStore)
  readonly facade = inject(MainConciliacionBancariaFacade)
  readonly alertError = inject(AlertErrorService)
  readonly toast = inject(ToastService)
  readonly impresiones = inject(ImpresionesContabilidadService)
  readonly descargas = inject(DescargasContabilidadService)

  title = 'Conciliación Bancaria';
  wlabel = 130
  padding = 'pb-2'


  async search() {
    const response = await this.facade.search()
    if (!response.ok)
      this.toast.warning('Advertencia', 'No se encontrarón resultados');
  }

  opcionesDropdown(): DropdownOption[] {
    return [
      { text: 'Conciliación bancaria', icon: 'imprimir', action: () => this.impresiones.printConciliacionBancariaPDF(this.store.search()) },
      { text: 'Operaciones no registradas por el banco', icon: 'imprimir', action: () => this.impresiones.printBankOperationsNoConciliadasPDF(this.store.search()) },
    ]
  }

  exportConciliacion = () => this.descargas.downloadConciliacionExcel(this.store.search())
}
