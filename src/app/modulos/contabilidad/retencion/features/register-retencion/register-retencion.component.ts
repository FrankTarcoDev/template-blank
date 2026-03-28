import { Component, computed, effect, inject, input } from '@angular/core';
import { ButtonComponent, HeaderComponent, AlertErrorService, ToastService, handleErrorsApi } from "ng-components-tsi";
import { RegisterRetencionResourcesStore } from './store/register-retencion-resources.store';
import { RegisterRetencionFacade } from './facade/register-retencion-facade';
import { RegisterRetencionStore } from './store/register-retencion.store';
import { Location } from '@angular/common';
import { HeaderRetencionComponent } from "@contabilidad/retencion/ui/header-retencion/header-retencion.component";

@Component({
  selector: 'app-register-retencion',
  imports: [ButtonComponent, HeaderComponent, HeaderRetencionComponent],
  templateUrl: './register-retencion.component.html',
  styles: ``,
  providers: [RegisterRetencionStore,RegisterRetencionResourcesStore, RegisterRetencionFacade]
})
export default class RegisterRetencionComponent {

  padding = 'pb-2'
  wlabel = 130
  context = input<string>()
  tipo = input<string>()

  extemporaneaMode = computed(() => !!this.tipo())
  title = computed(() => this.extemporaneaMode() ? 'Nuevo documento de retención extemporánea' : 'Nuevo documento de retención')

  readonly resources = inject(RegisterRetencionResourcesStore)
  readonly facade = inject(RegisterRetencionFacade)
  readonly store = inject(RegisterRetencionStore)
  readonly alertError = inject(AlertErrorService)
  readonly toast = inject(ToastService)
  readonly location = inject(Location)

  lstSeries = computed(() => this.extemporaneaMode() ? this.resources.lstSeriesExtemporaneas() : this.resources.lstSeries())

  constructor(){
    effect(() => {
      if(this.resources.resourcesLoaded()){
        this.facade.init(this.context(), this.extemporaneaMode())
      }
    })
  }

  blurFemisi = () => this.facade.blurFemisi()

  async save() {
    const mode = this.extemporaneaMode();
    const valida = this.facade.validar(mode)
    if(valida) {
      this.alertError.mostrarModalError(valida)
      return
    }
    const response = await this.facade.save(mode)
    if(!response.ok){
      handleErrorsApi(response.error, this.alertError)
      return;
    }
    this.toast.success('Éxito', 'La retención se ha guardado correctamente')
    this.onBack()
  }

  onBack = () => this.location.back()

}
