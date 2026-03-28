import { Component, computed, inject, signal } from '@angular/core';

import { rxResource } from '@angular/core/rxjs-interop';
import { DecimalPipe } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, ButtonComponent, DobleInputComponent, InputComponent, MdGenericoComponent, AlertaComponent } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { cleanNumber, dhList, formatFloat, formatNumber } from 'shared-tsi';
import { TbancosService } from '@configuracion/tbancos/data-access/tbancos.service';
import { DetalleCancelacion } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';
import { TProyectosService } from '@contabilidad/configuracion/proyectos/data-access/tproyectos.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { TipoDocumentoService } from '@contabilidad/configuracion/tipo-documento/data-access/tipo-documento.service';

@Component({
  selector: 'app-md-register-operacion',
  imports: [MdGenericoComponent, DobleInputComponent, InputComponent, ButtonComponent, AlertaComponent],
  templateUrl: './md-register-operacion.component.html',
  styleUrl: './md-register-operacion.component.scss',
  animations: [fadeInOut],
  providers: [DecimalPipe]
})
export class MdRegisterOperacionComponent {

  private tbancosService = inject(TbancosService)
  private medioPagoService = inject(MedioPagoService)
  private tProyectosService = inject(TProyectosService)
  private tipoDocumentoService = inject(TipoDocumentoService);
  private decimalPipe = inject(DecimalPipe)
  private alertErrorService = inject(AlertErrorService)
  private modalService = inject(NgbActiveModal)
  private sesion = inject(SesionService)
  private modalsCxcService = inject(ModalsCxcService)
  isEdit: boolean = false;

  rxOperaciones = rxResource({
    loader: () => this.tbancosService.findOperaciones(true)
  })
  operacionesList = computed(() => this.rxOperaciones.value() || [])

  rxMediosPago = rxResource({
      loader: () => this.medioPagoService.getMediosPago(true)
  })
  mediosPagoList = computed(() => this.rxMediosPago.value() || [])

  rxProyectos = rxResource({
    loader: () => this.tProyectosService.findAll()
  })
  proyectosList = computed(() => this.rxProyectos.value() || [])

  rxDocumentos = rxResource({
    loader: () => this.tipoDocumentoService.findAll()
  })
  documentosList = computed(() => this.rxDocumentos.value() || [])

  tcambio:number
  periodo: number
  mes: number
  sender = {
    monto: '0.00',
    tcambio: 0,
    tipdep: null,
    codban: '',
    dh: '',
    cuenta: '',
    refere: '',
    op: '',
    item: null,
    impor01: '0.00',
    impor02: '0.00',
    tipmon:'',
    codigo:'',
    razon:'',
    tdocum:'',
    serie:'',
    numero:'',
    proyec:null
  }

  monedas = this.sesion.getMonedas()
  dhList = dhList
  key: 'cxc' | 'cxp' = 'cxc'
  isProyecRequired = signal(false)
  canViewReferencia = signal<boolean>(false)
  viewAlert = signal<boolean>(false)

  onChangeDeposito() {
    const { impor01, impor02 } = this.sender
    this.sender.tcambio = cleanNumber(impor01) / cleanNumber(impor02)
    this.sender.impor01 = formatNumber(this.decimalPipe, cleanNumber(impor01))
    this.sender.impor02 = formatNumber(this.decimalPipe, cleanNumber(impor02))
  }

  blurImporte = () => {
    const importe = cleanNumber(this.sender.monto)
    if(importe <= 0){
      this.alertErrorService.mostrarModalError(`El campo "Importe" debe ser mayor a 0.`)
      return;
    }
    this._calcularDepositos()
  }
  validations(){
      const { codban, tipdep, op, monto} = this.sender
      if(!codban){
        this.alertErrorService.mostrarModalError('La operación es obligatoria')
        return false
      }
      if(!tipdep){
        this.alertErrorService.mostrarModalError('El medio de pago es obligatorio')
        return false
      }
      if (!op) {
        this.alertErrorService.mostrarModalError('La O.P es obligatoria')
        return false
      }
      if (cleanNumber(monto) <= 0) {
        this.alertErrorService.mostrarModalError('El importe es obligatorio')
        return false
      }
      if(this.isProyecRequired() && !this.sender.proyec){
        this.alertErrorService.mostrarModalError('El proyecto es obligatorio')
        return false
      }
      return true
  }

  adicionar() {
    const { codban, tipdep, tcambio, dh, cuenta, op, monto, item, impor01, impor02, tipmon, codigo, razon, tdocum, serie, numero, proyec } = this.sender

    if(!this.validations()) return

    const operacion = this.operacionesList().find(item => item.codban == codban)

    const send: DetalleCancelacion = {
      codban,
      cuenta,
      deposito: formatFloat(monto),
      desban: operacion ? operacion.descri : '',
      dh,
      impor01: formatFloat(impor01),
      impor02: formatFloat(impor02),
      op,
      tipcam: tcambio,
      tipmon,
      tipdep,
      item,
      codigo,
      razon,
      tdocum,
      serie,
      numero,
      proyec
    }

    this.modalService.close(send)
  }
  onChangeOperacion() {
    const operacion = this.operacionesList().find(op => op.codban == this.sender.codban)
    if (operacion){
      this.sender.cuenta = operacion.cuentacon
      this.sender.tipmon = operacion.moneda
      this.sender.tcambio = this.tcambio
      this.isProyecRequired.set(operacion.proyec == 'S')
      this._calcularDepositos()
    }
  }
  private _calcularDepositos(): void {
    const esPEN = this.sender.tipmon == 'PEN'
    const monto = cleanNumber(this.sender.monto)
    const tcambio = this.sender.tcambio

    const montoConvertido = esPEN
      ? formatFloat(monto / tcambio)
      : formatFloat(monto * tcambio)

    this.sender.impor01 = formatNumber(
      this.decimalPipe,
      esPEN ? monto : montoConvertido
    )

    this.sender.impor02 = formatNumber(
      this.decimalPipe,
      esPEN ? montoConvertido : monto
    )
  }

  onChangeMedioPago() {
    const medioPago = this.mediosPagoList().find(mp => mp.codigo == this.sender.tipdep)
    if(medioPago){
      const dh = medioPago.dh?.toUpperCase() == 'H' ? 'H' : 'D'
      this.sender.dh = this.key === 'cxc'
        ? dh
        : dh === 'H' ? 'D' : 'H'
    }
  }

  onChangeMoneda() {
    this._calcularDepositos()
  }
  openReferencia() {
    this.modalsCxcService.openReferenciaSimple(this.periodo, this.mes, (result:any) => {
      const { data } = result
      const {codigo, razon, tdocum, serie, numero, importe} = data
      this.sender = {
        ...this.sender,
        codigo,
        razon,
        tdocum,
        serie,
        numero,
        ...(importe && { monto: importe } )
      }
      this._calcularDepositos()
    }, this.sender)
  }

}
