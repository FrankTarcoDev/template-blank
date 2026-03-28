import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { ButtonComponent, InputComponent, DobleInputComponent, TableUltimateComponent, DropdownMenuComponent, handleErrorsApi, AlertErrorService, DropdownOption, ToastService } from "ng-components-tsi";
import { UiInfoRegComprasComponent } from "@contabilidad/registro-compras/ui/ui-info-reg-compras/ui-info-reg-compras.component";
import { RegisterCajaChicaStore } from '../register-caja-chica/store/register-caja-chica.store';
import { DecimalPipe } from '@angular/common';
import { RecursosStore } from '../register-caja-chica/store/recursos.store';
import { ContCajaChicaFacade } from './facade/cont-caja-chica.facade';
import { ContCajaChicaStore } from './store/cont-caja-chica.store';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { MontosCalcularCxcComponent } from "@shared/utils/montos-calcular-cxc/montos-calcular-cxc.component";
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { formatCompr010 } from '@contabilidad/shared/utils/fn-format-compr010';
import { COMPR040_TIPO } from '@contabilidad/caja-chica/utils/constantes';
import { Router } from '@angular/router';
import { pathEditCajaChica, pathListCajaChica } from '@contabilidad/caja-chica/utils/routes-constantes';
import { CONTABILIDAD_ACTIONS } from '@contabilidad/shared/utils/action-type';
import { FlujoCajaStore } from '@contabilidad/shared/store/flujo-caja.store';
import { FlujoCajaFacade } from '@contabilidad/shared/facade/flujo-caja.facade';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CajaChicaRequest } from '@contabilidad/caja-chica/models/caja-chica-request';

@Component({
  selector: 'app-cont-caja-chica',
  imports: [ButtonComponent, UiInfoRegComprasComponent, InputComponent, DobleInputComponent, DecimalPipe, TableUltimateComponent, DropdownMenuComponent, MontosCalcularCxcComponent],
  templateUrl: './cont-caja-chica.component.html',
  styles: ``,
  providers: [RegisterCajaChicaStore, RecursosStore, ContCajaChicaFacade, ContCajaChicaStore, FlujoCajaStore, FlujoCajaFacade],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations:[fadeInOut]
})
export default class ContCajaChicaComponent {
  readonly facade = inject(ContCajaChicaFacade)
  readonly store = inject(RegisterCajaChicaStore)
  readonly det_store = inject(ContCajaChicaStore)
  readonly flujo_store = inject(FlujoCajaStore)
  readonly flujo_facade = inject(FlujoCajaFacade)
  readonly resources = inject(RecursosStore)
  readonly alertError = inject(AlertErrorService)
  readonly toast = inject(ToastService)
  readonly router = inject(Router)

  readonly modalService = inject(NgbActiveModal, { optional: true })
  

  wlabelH = 80;
  wlabel = 120
  padding = 'pb-1'

  isModal = input<boolean>(false)
  numint = input<string>('')
  dataCaja = input<CajaChicaRequest>(null)
  tipo = computed(() => this.getTipo(this.numint()))

  constructor() {
    effect(() => {
      if (this.numint()) {
        this.loadData(this.numint())
        this.facade.initCalcular()
        return
      }
      if (this.dataCaja()) {
        this.loadData(null, this.dataCaja())
        this.facade.initCalcular()
        return
      }
    })
  }
  
  private mapRoute = {
    [CONTABILIDAD_ACTIONS.CONTABILIZAR]: () => pathListCajaChica,
    [CONTABILIDAD_ACTIONS.ATRAS]: (numint:string) => pathEditCajaChica(this.numint())
  }

  back = (usecase:CONTABILIDAD_ACTIONS = CONTABILIDAD_ACTIONS.ATRAS) => {
    if(this.isModal()) {
      this.modalService.close(true)
      return
    }
    this.router.navigateByUrl(this.mapRoute[usecase](this.numint()))
  }
  
  getTipo(numint:string) {
    if(!numint) return 'caja chica'
    const { tipo } = formatCompr010(numint)
    return tipo == COMPR040_TIPO.RENDICION ? 'rendición' : 'caja chica'
  }

  opcionesDropdownDetalle(data: DetalleMantenerAsiento): DropdownOption[] {
    return [
      { text: 'Modificar', icon: 'editar', action: () => this.facade.openItem(data) }
    ]
  }

  async loadCalculate() {
    const result = await this.facade.loadCalculate()
    if (!result.ok) handleErrorsApi(result.error, this.alertError)
  }

  async loadContabilizar() {
    const response = await this.facade.loadContabilizar()
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return;
    }
    this.toast.success('Éxito', `Se contabilizo la ${this.tipo()} correctamente`)
    if(this.flujo_store.haveFlujocaja){
      const { asiento } = response.result
      this.flujo_facade.setDataContable(asiento)
      return;
    }
    this.back(CONTABILIDAD_ACTIONS.CONTABILIZAR)
  }

  async loadData(numint: string, data?: CajaChicaRequest) {
    const result = await this.facade.loadData(numint, data)
    if (!result.ok) handleErrorsApi(result.error, this.alertError)
  }

  async predeterminada() {
    const { tipo, docume } = this.store.data()
    const result = await this.facade.predeterminada(tipo, docume)
    if (!result.ok) handleErrorsApi(result.error, this.alertError)
  }

  openFlujo = () => this.flujo_facade.openFlujoCaja((result:boolean) => this.flujoResolver(result), null, this.numint())
  
  flujoResolver(result:boolean) {
    if(!result) return;
    this.back(CONTABILIDAD_ACTIONS.CONTABILIZAR)
  }

}
