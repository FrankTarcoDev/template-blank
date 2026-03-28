import { Component, computed, inject, input, signal } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, handleErrorsApi, HeaderComponent, ToastService, TableUltimateComponent } from "ng-components-tsi";
import { ConfiguracionUiDiferenciaCambio, UiHeaderAjusteDiferenciaCambioComponent } from "@contabilidad/ajuste-diferencia-cambio/shared/ui/ui-header-ajuste-diferencia-cambio/ui-header-ajuste-diferencia-cambio.component";
import { RecursosService } from '@shared/data-access/recursos.service';
import { ConsultaDiferenciaCambio } from '@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio';
import { tCambioResolverData } from '@contabilidad/ajuste-diferencia-cambio/cuenta-analisis/helper/tcambioResolverData';
import { AjusteDiferenciaCambioFacade } from '@contabilidad/ajuste-diferencia-cambio/shared/facade/ajuste-diferencia-cambio.facade';
import { createMessageErrorTC } from '@archivos/tipo-cambio/helper/createMessageError';
import { ModalsArchivosService } from '@archivos/archivos-shared/data-access/modals-archivos.service';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { validaArray } from 'shared-tsi';
import { DiferenciaCambioService } from '@contabilidad/ajuste-diferencia-cambio/shared/data-access/diferencia-cambio.service';
import { TipoCambioFacade } from '@archivos/tipo-cambio/facade/tipo-cambio.facade';
import { dataTableDiferenciaCambioCuentas } from '../cuenta/utils/datatable';
import { mapToDiferenciaCambioCuentaRequest } from '../cuenta/helper/mapToDiferenciaCambioCuentaRequest';

@Component({
  selector: 'app-dolarizacion-por-cuenta',
  imports: [ButtonComponent, TableUltimateComponent, HeaderComponent, UiHeaderAjusteDiferenciaCambioComponent],
  templateUrl: './dolarizacion-por-cuenta.component.html',
  styles: ``,
  providers:[AjusteDiferenciaCambioFacade, TipoCambioFacade],
})
export default class DolarizacionPorCuentaComponent {

  private readonly recursos = inject(RecursosService)
  private readonly alertConfirm = inject(AlertConfirmationService)
  private readonly alertError = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  private readonly modalsArchivos = inject(ModalsArchivosService)

  private diferenciaCambioService = inject(DiferenciaCambioService)
  private facade = inject(AjusteDiferenciaCambioFacade)
  private facade_tcambio = inject(TipoCambioFacade)

  config: ConfiguracionUiDiferenciaCambio = { showCliente: false, showCodtana: false, showTcambio:true }
  header = dataTableDiferenciaCambioCuentas

  lstCuentas = signal<PlanCuentas[]>([])
  haveData = computed(() => this.lstCuentas().length > 0)

  title = input<string>();
  sender: ConsultaDiferenciaCambio = {
    libro: '11',
    moneda: 'USD',
    fecha: this.recursos.getUltimoDiaPeriodoAnterior(),
    femisi: this.recursos.getUltimoDiaPeriodoAnterior(),
  }

  ngOnInit() {
    this.getTipoCambio(this.sender.fecha)
  }

  cambioFemisi = () => this.getTipoCambio(this.sender.femisi)
  cambioFecha = async () => {
    await this.getTipoCambio(this.sender.fecha)
    this.sender.femisi = this.sender.fecha
  }

  async getTipoCambio(fecha?: string) {
    const response = await this.facade_tcambio.getTipoCambio(fecha, this.sender.moneda)
    if (!response.ok) {
      tCambioResolverData(this.sender, null)
      this.alertError.mostrarModalError(createMessageErrorTC(fecha))
      return
    }
    tCambioResolverData(this.sender, response.result)
  }

  async reboot() {
    const valida = this.facade.validaReboot(this.sender.fecha)
    if (valida) {
      this.toast.error('Error', valida)
      return
    }
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: this.facade.getTextConfirm(this.sender.fecha) })
    if (!confirm) return
    const response = await this.facade.reboot(this.sender.libro, this.sender.fecha)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Éxito', 'La información se reinició correctamente.')
  }

  openCuentas() {
    const usedCuentas = this.lstCuentas().map(c => c.cuenta)
    this.modalsArchivos.openHelpPlanCuentas((data: PlanCuentas[]) => this.cuentasResolver(data), usedCuentas, this.sender.moneda, true)
  }

  cuentasResolver(list: PlanCuentas[]) {
    if (!validaArray(list)) return
    this.lstCuentas.update(current => [...current, ...list])
  }

  async deleteCuenta(row: PlanCuentas) {
    const html = `¿Está seguro de eliminar la cuenta
    <b>${row.cuenta} - ${row.nombre}</b>?`
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: html })
    if (!confirm) return
    this.lstCuentas.update(current => current.filter(c => c.cuenta != row.cuenta))
  }

  account() {
    if (!this.sender.tcamb01) {
      this.toast.error('Error', 'El tipo de cambio es requerido.');
      return
    }
    if (!this.haveData()) {
      this.toast.error('Error', 'Debe agregar al menos una cuenta para contabilizar.');
      return
    }
    const request = mapToDiferenciaCambioCuentaRequest(this.sender, this.lstCuentas())
    this.diferenciaCambioService.accountCuentas(request).subscribe({
      next: (res) => this.toast.success('Exito', res.message),
      error: (err) => handleErrorsApi(err, this.alertError)
    })
  }

}
