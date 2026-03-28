import { Component, computed, inject, input } from '@angular/core';
import { HeaderComponent, ButtonComponent, handleResource, AlertErrorService, handleErrorsApi, ToastService, AlertConfirmationService } from 'ng-components-tsi';
import { ConsultaDiferenciaCambio } from '@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio';
import { TipoAnaliticaService } from '@contabilidad/configuracion/tipos-analitica/data-access/tipo-analitica.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { UiHeaderAjusteDiferenciaCambioComponent } from '@contabilidad/ajuste-diferencia-cambio/shared/ui/ui-header-ajuste-diferencia-cambio/ui-header-ajuste-diferencia-cambio.component';
import { createMessageErrorTC } from '@archivos/tipo-cambio/helper/createMessageError';
import { DiferenciaCambioService } from '@contabilidad/ajuste-diferencia-cambio/shared/data-access/diferencia-cambio.service';
import { AjusteDiferenciaCambioFacade } from '@contabilidad/ajuste-diferencia-cambio/shared/facade/ajuste-diferencia-cambio.facade';
import { TipoCambioFacade } from '@archivos/tipo-cambio/facade/tipo-cambio.facade';
import { tCambioResolverData } from '../cuenta-analisis/helper/tcambioResolverData';
import { mapToCuentaAnalisisRequest } from '../cuenta-analisis/helper/mapToCuentaAnalisisRequest';

@Component({
  selector: 'app-dolarizacion-por-cuenta-analisis',
  imports: [ButtonComponent, HeaderComponent, UiHeaderAjusteDiferenciaCambioComponent],
  templateUrl: './dolarizacion-por-cuenta-analisis.component.html',
  styles: ``,
  providers:[AjusteDiferenciaCambioFacade, TipoCambioFacade],
})
export default class DolarizacionPorCuentaAnalisisComponent {

  private readonly analitica = inject(TipoAnaliticaService)
  private readonly recursos = inject(RecursosService)

  private readonly alertConfirm = inject(AlertConfirmationService)
  private readonly alertError = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  private diferenciaCambioService = inject(DiferenciaCambioService)
  private facade = inject(AjusteDiferenciaCambioFacade)
  private facade_tcambio = inject(TipoCambioFacade)

  title = input<string>();
  sender:ConsultaDiferenciaCambio = {
    libro:'11',
    moneda:'USD',
    fecha: this.recursos.getUltimoDiaPeriodoAnterior(),
    femisi: this.recursos.getUltimoDiaPeriodoAnterior(),
  }

  rxAnalitica = handleResource(() => this.analitica.findAll(true))
  lstAnalitica = computed(() => this.rxAnalitica.value() || [])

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
    if(!response.ok) {
      tCambioResolverData(this.sender,null)
      this.alertError.mostrarModalError(createMessageErrorTC(fecha))
      return
    }
    tCambioResolverData(this.sender,response.result)
  }

  async reboot() {
    const valida = this.facade.validaReboot(this.sender.fecha)
    if(valida) {
      this.toast.error('Error', valida)
      return
    }
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({showTextarea:false, texto: this.facade.getTextConfirm(this.sender.fecha)})
    if(!confirm) return
    const response = await this.facade.reboot(this.sender.libro, this.sender.fecha)
    if(!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Éxito', 'La información se reinició correctamente.')
  }

  account(){
    if(!this.sender.tcamb01) {
      this.toast.error('Error', 'El tipo de cambio es requerido.');
      return
    }
    const request = mapToCuentaAnalisisRequest(this.sender)
    this.diferenciaCambioService.accountTAnalitica(request).subscribe({
      next:(res) => this.toast.success('Exito', res.message),
      error:(err) => handleErrorsApi(err, this.alertError) 
    })
  }

}
