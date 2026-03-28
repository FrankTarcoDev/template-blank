import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { ProveedorRegistroCompras } from '@proveedor/models/proveedor-registro-compras';
import { claseDefectoComprasList, DEFECTOS_COMPRAS_PROVEEDOR } from '@proveedor/utils/constantes';
import { REGIMENLIST } from '@contabilidad/registro-compras/utils/constantes';
import { MdGenericoComponent, InputComponent, SwitchActivoComponent, ToastService, handleErrorsApi, AlertErrorService, showError } from "ng-components-tsi";
import { RecursosStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/recursos.store';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { ContabilidadStore } from '@contabilidad/shared/store/contabilidad.store';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { CentroCostoResponse } from '@contabilidad/configuracion/centro-costo/models/centro-costo-response.model';
import { ProveedorDetalleService } from '@archivos/proveedor/data-access/proveedor-detalle.service';
import { to, validarVacioAndNull } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-md-registro-defecto-compras',
  imports: [MdGenericoComponent, InputComponent, SwitchActivoComponent, DobleInputBuscarComponent],
  templateUrl: './md-registro-defecto-compras.component.html',
  providers: [RecursosStore, ContabilidadStore]
})

export class MdRegistroDefectoComprasComponent {

  private readonly modalService = inject(NgbActiveModal)
  readonly resource = inject(RecursosStore)
  readonly contabilidadStore = inject(ContabilidadStore)
  readonly proveedorDetalle = inject(ProveedorDetalleService)
  readonly toast = inject(ToastService)
  readonly alertError = inject(AlertErrorService)

  title = 'Nuevo defecto en registro de comprasa'
  padding = 'pb-1'
  wlabel = 120

  claseList = claseDefectoComprasList
  codcli: string = null
  sender: ProveedorRegistroCompras = {
    situac: 'S'
  } as ProveedorRegistroCompras

  usedClases: number[] = []

  defectosKey = DEFECTOS_COMPRAS_PROVEEDOR

  private CAMPOS_API = [
    { flag: 'disabledCuenta', value: 'cuenta', clase: DEFECTOS_COMPRAS_PROVEEDOR.CUENTA_GASTO },
    { flag: 'disabledCCosto', value: 'ccosto', clase: DEFECTOS_COMPRAS_PROVEEDOR.CENTRO_COSTO },
    { flag: 'disabledSubcco', value: 'subcco', clase: DEFECTOS_COMPRAS_PROVEEDOR.SUBCENTRO_COSTO },
    { flag: 'disabledProyec', value: 'proyec', clase: DEFECTOS_COMPRAS_PROVEEDOR.PROYECTO }
  ] as const

  ngOnInit() {
    this.claseList = this.claseList.filter(item => !this.usedClases.includes(Number(item.clase)))
  }

  closeModal() {
    this.modalService.close(this.sender)
  }

  async save() {
    const isCuentaGasto = this.sender.clase == DEFECTOS_COMPRAS_PROVEEDOR.CUENTA_GASTO
    if (!isCuentaGasto) {
      this.saveClaseUseCase()
      return
    }
    this.saveCtaGastoUseCase()
  }
  
  async saveCtaGastoUseCase() {
    if(!this.validaCtaGasto()) return
    const senderContabilidad = this.contabilidadStore.sender()

    try{
      for (const c of this.CAMPOS_API) {
        if (!senderContabilidad[c.flag]) continue

        const payload = {
          ...this.sender,
          tipcli: 'B',
          codcli: this.codcli,
          clase: c.clase,
          valor: senderContabilidad[c.value]
        }
        await firstValueFrom(this.proveedorDetalle.saveDefectoCompras(payload))
      }
      this.modalService.close(true)
    }catch(error){
      handleErrorsApi(error, this.alertError)
    }
  }

  validaCtaGasto() {
    const { disabledCuenta, disabledCCosto, disabledSubcco, disabledProyec } = this.contabilidadStore.sender()
    const { enableCcosto, enableSubccosto, enableProyecto } = this.contabilidadStore
    if(!disabledCuenta) return showError(this.toast,'El campo Cuenta de gasto es obligatorio.');
    if (enableCcosto() && !disabledCCosto) return showError(this.toast,'El campo Centro de costo es obligatorio.');
    if (enableSubccosto() && !disabledSubcco) return showError(this.toast,'El campo Subcentro de costo es obligatorio.');
    if (enableProyecto() && !disabledProyec) return showError(this.toast,'El campo Proyecto es obligatorio.');
    return true
  }

  async saveClaseUseCase() {
    if (!validarVacioAndNull(this.sender.valor)) {
      this.toast.error('Error', 'El valor defecto no puede estar vacio')
      return
    }
    this.sender.tipcli = 'B'
    this.sender.codcli = this.codcli
    const [error, _result] = await to(firstValueFrom(this.proveedorDetalle.saveDefectoCompras(this.sender)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.toast.success('Éxito', 'Se registró correctamente el defecto de compra')
    this.modalService.close(true)
  }

  change() {
    this.sender.valor = ''
  }

  onCuenta = (cuenta: PlanCuentas) => this.contabilidadStore.onCuenta(cuenta)

  onCentroCosto = (ccosto: CentroCostoResponse) => this.contabilidadStore.onCcosto(ccosto)

  disabledCuenta = (disabled: boolean) => this.contabilidadStore.disableCuenta(disabled)

  disabledCcosto = (disabled: boolean) => this.contabilidadStore.disabledCcosto(disabled)
}
