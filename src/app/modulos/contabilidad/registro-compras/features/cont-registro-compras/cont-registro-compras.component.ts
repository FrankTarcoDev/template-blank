import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { ButtonComponent, HeaderComponent, InputComponent, DropdownMenuComponent, DobleInputComponent, ToastService, AlertErrorService, handleErrorsApi, DropdownOption, TableUltimateComponent } from "ng-components-tsi";
import { UiInfoRegComprasComponent } from "@contabilidad/registro-compras/ui/ui-info-reg-compras/ui-info-reg-compras.component";
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ContRegistroComprasFacade } from './facade/cont-registro-compras.facade';
import { datatableDetalleContabilizarCompras } from '@contabilidad/registro-compras/utils/datatable-contabilizar-compras';
import { ContRegistroComprasStore } from '@contabilidad/registro-compras/features/cont-registro-compras/store/cont-reg-compras.store';
import { Router } from '@angular/router';
import { pathEditCajaChica } from '@contabilidad/caja-chica/utils/routes-constantes';
import { pathListCompras } from '@contabilidad/registro-compras/utils/routes-constantes';
import { DecimalPipe } from '@angular/common';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { MontosCalcularCxcComponent } from "@shared/utils/montos-calcular-cxc/montos-calcular-cxc.component";
import { SesionService } from 'core-tsi';

@Component({
  selector: 'app-cont-registro-compras',
  imports: [ButtonComponent, HeaderComponent, UiInfoRegComprasComponent, InputComponent, DobleInputComponent, DecimalPipe, DropdownMenuComponent, MontosCalcularCxcComponent, TableUltimateComponent],
  templateUrl: './cont-registro-compras.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [fadeInOut],
  providers: [ContRegistroComprasFacade, ContRegistroComprasStore]
})
export default class ContRegistroComprasComponent {
  readonly sesion = inject(SesionService)
  readonly facade = inject(ContRegistroComprasFacade)
  readonly store = inject(ContRegistroComprasStore)
  readonly toast = inject(ToastService)
  readonly alertError = inject(AlertErrorService)
  readonly router = inject(Router)

  title = 'Contabilización de comprobantes de compras'
  wlabel = 100
  padding = 'pb-2'

  numint = input<string>()
  cajaID = input<string>()
  cajaMode = computed(() => !!this.cajaID())

  tableHeader = datatableDetalleContabilizarCompras

  documesList = this.sesion.getValue('tDocumes', [])
  constructor() {
    effect(() => {
      if (this.numint()) {
        this.load(this.numint())
        
      }
    })

    effect(() => {
      if (this.store.count() == 0) {
        this.store.totales.set(null)
        this.facade.initCalcular()
      }
    })
  }

  async load(numint:string) {
    const response = await this.facade.loadData(numint)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.facade.initCalcular()
  }

  onBack() {
    if (this.cajaMode()) {
      this.router.navigate([`${pathEditCajaChica(this.cajaID())}`])
      return
    }
    this.router.navigate([`${pathListCompras}`])
  }

  predeterminada() {
    this.facade.loadDetail(this.numint())
  }

  async calculate() {
    const response = await this.facade.loadCalculate()
    if (!response.ok) handleErrorsApi(response.error, this.alertError)
  }

  async contabilizar() {
    const response = await this.facade.loadContabilizar()
    if (response.ok) {
      this.toast.success('Exito','Se contabilizó correctamente.')
      this.onBack()
      return
    }
    handleErrorsApi(response.error, this.alertError)
  }

  opcionesDropdownDetalle(data: DetalleMantenerAsiento): DropdownOption[] {
      return [
        { text: 'Modificar', icon: 'editar' , action:() => this.facade.openItem(data) },
        { text: 'Subdividir', icon: 'refresh', action:() => this.facade.openSubdividirItem(data) }
      ]
    }
}
