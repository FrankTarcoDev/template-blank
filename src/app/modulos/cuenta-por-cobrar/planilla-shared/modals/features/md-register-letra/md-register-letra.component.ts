import { Component, computed, effect, inject, signal} from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RecursosService } from '@shared/data-access/recursos.service';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { AlertErrorService, DobleInputComponent, InputComponent, MdGenericoComponent } from 'ng-components-tsi';
import { cleanNumber } from 'shared-tsi';

@Component({
  selector: 'app-md-register-letra',
  imports: [MdGenericoComponent,DobleInputBuscarComponent,DobleInputComponent,InputComponent],
  templateUrl: './md-register-letra.component.html'
})
export class MdRegisterLetraComponent {
  private recursosCuentaCobrarPagarService = inject(RecursosCuentaCobrarPagarService);
  private recursosCxcService = inject(RecursosCxcService)
  private alertErrorService = inject(AlertErrorService)
  private recursos = inject(RecursosService)
  private activeModal = inject(NgbActiveModal)
  isEdit: boolean = false;
  wlabel = 110
  monedaPlanilla:string = 'PEN'
  key = signal(null)
  sender = {
    item: null,
    codcli:'',
    doc_razonc:'',
    disabledcodcli: false,
    codacep: '',
    doc_razonc_acep: '',
    disabledcodacep: false,
    tipdoc: null,
    series: 0,
    importe: null,
    refere: '',
    refere02: '',
    femisi: null,
    fvenci: this.recursos.getFechaActual(),
    aval01: '',
    desaval01: '',
    aval02: '',
    desaval02: '',
    cuenta: null
  }
  rxDocumentos = rxResource({
    loader: () => this.key() !== 'letras' ?this.recursosCuentaCobrarPagarService.getDocumentosCobranza(60,0) : this.recursosCuentaCobrarPagarService.getTipoDocumentoForServiceV2('')
  })
  documentosList = computed(() => this.rxDocumentos.value() || [])
  rxDocumentoLetra = rxResource({
    request: () => !this.isEdit ? true : undefined,
    loader: () => this.recursosCxcService.getDocumentosCobranzaByTipdoc(5)
  });

  interlocutor = computed(() => this.key() === 'letras' ? 'Proveedor' : 'Cliente')
  typeInterlocutor = computed(() => this.key() === 'letras' ? 'proveedor' : 'cliente')

  constructor(){
    effect(() => {
      this.sender.tipdoc = this.key() !== 'letras' ? 5 : 'L5'
      const docLetra = this.rxDocumentoLetra.value();
      if (!docLetra?.clases?.length) return;

      const cuenta = docLetra.clases.find(
        c => c.clase == 70 && c.moneda == this.monedaPlanilla
      )?.codigo ?? null;

      this.sender.cuenta = cuenta;
    });
  }

  onChangeVencimiento(){
    if(this.sender.fvenci < this.sender.femisi){
      this.alertErrorService.mostrarModalError('La fecha de vencimiento no puede ser menor a la fecha de emisión')
      this.sender.fvenci = null
    }
  }
   private validations(): boolean {
    if(!this.sender.codcli){
      const message = this.key() === 'letras' ? 'El cliente es obligatorio' : 'El proveedor es obligatorio'
      this.alertErrorService.mostrarModalError(message);
      return false
    }
    if(!this.sender.codacep && this.key() === null){
      this.alertErrorService.mostrarModalError('El aceptante es obligatorio');
      return false
    }
    if(!this.sender.tipdoc){
      this.alertErrorService.mostrarModalError('El tipo de documento es obligatorio');
      return false
    }
    if(!this.sender.importe){
      this.alertErrorService.mostrarModalError('El importe es obligatorio');
      return false
    }
    return true
  }
  onContinuar(){
    if(!this.validations()) return
    const dataSend = {
      ...this.sender,
      importe: cleanNumber(this.sender.importe)
    }
    this.activeModal.close(dataSend)
  }
}
