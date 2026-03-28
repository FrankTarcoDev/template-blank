import { Component, computed, inject, output, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { AlertErrorService, DobleInputComponent, InputComponent, MdGenericoComponent } from 'ng-components-tsi';
import { cleanNumber, dhList, FACTORES, getValueOfList } from 'shared-tsi';

@Component({
  selector: 'app-md-register-documento',
  imports: [MdGenericoComponent,DobleInputComponent, DobleInputBuscarComponent,InputComponent],
  templateUrl: './md-register-documento.component.html',
  styleUrl: './md-register-documento.component.scss'
})
export class MdRegisterDocumentoComponent {
  private recursosCxcService = inject(RecursosCxcService);
  private medioPagoService = inject(MedioPagoService)
  private sesion = inject(SesionService)
  private alertErrorService = inject(AlertErrorService)
  isEdit: boolean = false;
  wlabel = 110
  codban = signal<number | null>(null)
  monedaPlanilla:string
  sender = {
    item:null,
    tipdoc: null,
    codcli: null,
    doc_razonc: null,
    codban: null,
    tipcan: null,
    coduni: null,
    desuni: null,
    codflu: null,
    desflu: null,
    numdoc: 0,
    importe: null,
    femisi: null,
    fvenci: null,
    dh: null,
    refere:null,
    refere02:null,
    concep:null,
    cuenta:null,
    disabledcodcli: false,
    disabledcoduni: false,
    disabledcodflu: false
  }
  
  rxMediosPago = rxResource({
    loader: () => this.medioPagoService.getMediosPago()
  })
  mediosPagoList = computed(() => this.rxMediosPago.value() || [])

  rxDocumentosVarios = rxResource({
    loader: () => this.recursosCxcService.getDocumentosVarios()
  })
  documentosVariosList = computed(() => this.rxDocumentosVarios.value() || [])

  rxOperaciones = rxResource({
    loader: () => this.recursosCxcService.getOperacionesDocVarios()
  })
  operacionesList = computed(() => this.rxOperaciones.value() || [])

  dhList = dhList

  hasFlujoCaja = this.sesion.getFactorByKey(FACTORES.tieneFlujoDeCaja.key)

  selectedOperacion = computed(() =>{
    const operaciones = this.operacionesList()
    return getValueOfList(operaciones, this.codban(), 'codban')
  })

  hasFlujoCajaOperacion = computed(() => this.isCuentaFlujoCaja(this.selectedOperacion()?.cuentacta))

  canViewFlujoCaja = computed(()=> this.hasFlujoCaja && this.hasFlujoCajaOperacion())
  emitData = output<any>()
  private clearFlujoCaja() {
    this.sender.codflu = null
    this.sender.desflu = null
    this.sender.disabledcodflu = true
    this.sender.disabledcoduni = true
  }
  onChangeOperacion(){
    this.codban.set(this.sender.codban)
    if(!this.hasFlujoCajaOperacion()) {
      this.clearFlujoCaja()
    }
  }
  onChangeTipdoc(){
    const documento = getValueOfList(this.documentosVariosList(), this.sender.tipdoc, 'tipdoc')
    this.sender.dh = documento?.dh ?? null
  }
  private isCuentaFlujoCaja(cuenta?: string): boolean {
    return cuenta?.startsWith('10') ?? false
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
      this.alertErrorService.mostrarModalError('La fecha de vencimiento es obligatoria');
      return false
    }
    return true
  }
  onContinuar(){
    if(!this.validations()) return
    this.recursosCxcService.getCuentaDocumento(this.sender.tipdoc, this.sender.codcli, this.monedaPlanilla).subscribe({
      next: (res) => {
        const { status, object, message} = res
        if(status != 1){
          this.alertErrorService.mostrarModalError(message)
          return;
        }
        const cuenta = object;
        const dataSend = {
          ...this.sender,
          cuenta,
          importe: cleanNumber(this.sender.importe)
        }
        this.emitData.emit(dataSend)
      },
      error: () => {
        this.alertErrorService.mostrarModalError('No hay cuenta configurada.')
      }
    })
  }
}
