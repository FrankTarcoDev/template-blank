import { Component, computed, effect, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { EntidadesService } from '@configuracion/entidades/data-access/entidades.service';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RecursosService } from '@shared/data-access/recursos.service';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import {
  AlertErrorService,
  DobleInputComponent,
  InputComponent,
  MdGenericoComponent,
} from 'ng-components-tsi';

@Component({
  selector: 'app-md-register-cheque-cobranza',
  imports: [
    MdGenericoComponent,
    DobleInputBuscarComponent,
    DobleInputComponent,
    InputComponent,
  ],
  templateUrl: './md-register-cheque-cobranza.component.html'
})
export class MdRegisterChequeCobranzaComponent {
  private entidadesService = inject(EntidadesService);
  private recursosCuentaCobrarPagarService = inject(RecursosCuentaCobrarPagarService);
  private recursosCxcService = inject(RecursosCxcService);
  private recursos = inject(RecursosService)
  private alertErrorService = inject(AlertErrorService)
  private activeModal = inject(NgbActiveModal)
  isEdit: boolean = false;
  wlabel = 110;
  monedaPlanilla: string = 'PEN';
  key = signal(null)

  sender = {
    item: null,
    codcli: '',
    doc_razonc: '',
    disabledcodcli: false,
    tipdoc: 6,
    numdoc: 0,
    importe: null,
    refere: '',
    refere02: '',
    femisi: null,
    fvenci: this.recursos.getFechaActual(),
    codban: 0,
    concep: null,
    cuenta: null,
  };
  rxDocumentos = rxResource({
    loader: () =>
      this.recursosCuentaCobrarPagarService.getDocumentosCobranza(60, 0),
  });
  documentosList = computed(() => this.rxDocumentos.value() || []);
  rxDocumentoLetra = rxResource({
    request: () => (!this.isEdit ? true : undefined),
    loader: () => this.recursosCxcService.getDocumentosCobranzaByTipdoc(6),
  });
  rxEntidades = rxResource({
    loader: () => this.entidadesService.findAll()
  })
  entidadesList = computed(() => this.rxEntidades.value() || [])

  labelInterlocutor = computed(() => this.key() === 'cxp' ? 'Proveedor' : 'Cliente')
  typeInterlocutor = computed(() => this.key() === 'cxp' ? 'proveedor' : 'cliente')
  
  constructor() {
    effect(() => {
      const docLetra = this.rxDocumentoLetra.value();
      if (!docLetra?.clases?.length) return;

      const cuenta =
        docLetra.clases.find(
          (c) => c.clase == 70 && c.moneda == this.monedaPlanilla,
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
      this.alertErrorService.mostrarModalError('El cliente es obligatorio');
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
    if(!this.sender.fvenci){
      this.alertErrorService.mostrarModalError('La fecha de vencimiento es obligatoria')
      return false
    }
    return true
  }
  onContinuar() {
    if(!this.validations()) return
    this.activeModal.close(this.sender)
  }
}
