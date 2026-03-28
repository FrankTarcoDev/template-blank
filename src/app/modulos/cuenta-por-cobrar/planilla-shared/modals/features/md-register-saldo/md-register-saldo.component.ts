import { Component, computed, effect, HostListener, inject, output, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { UbicacionesService } from '@contabilidad/configuracion/ubicaciones/data-access/ubicaciones.service';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { DobleInputComponent, InputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { RecursosService } from '@shared/data-access/recursos.service';
import { TipoCambioAutomaticoService } from '@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { SaldosMigradosCxcService } from '@cuentas-cobrar/soporte/actualiza-saldos-migrados/data-access/saldos-migrados-cxc.service';
import { cleanNumber, formatFloat, formatNumber, validarVacioAndNull } from 'shared-tsi';
import { DecimalPipe } from '@angular/common';
import { OPERACIONES_LIST } from '@cuentas-cobrar/planilla-shared/utils/constantes';

@Component({
  selector: 'app-md-register-saldo',
  imports: [MdGenericoComponent,DobleInputBuscarComponent,DobleInputComponent, InputComponent],
  templateUrl: './md-register-saldo.component.html',
  styles: ``
})
export class MdRegisterSaldoComponent {
  private readonly sesion = inject(SesionService)
  private readonly recursosCxcService = inject(RecursosCxcService)
  private readonly ubicacionesService = inject(UbicacionesService)
  private readonly recursosService = inject(RecursosService)
  private readonly tipoCambioAutomaticoService = inject(TipoCambioAutomaticoService)
  private readonly saldosMigradosCxcService = inject(SaldosMigradosCxcService)
  private readonly toast = inject(ToastService)
  private readonly decimalPipe = inject(DecimalPipe)
  wlabel = signal(120)
  wlabelCuenta = signal(window.innerWidth < 992 ? 120 : 55)
  isEdit = signal<boolean>(false)
  title = computed(() => `${this.isEdit() ? 'Editar' : 'Nuevo'} saldo de cuentas por cobrar`)
  rxDocumentos = rxResource({ loader: () => this.recursosCxcService.getDocumentosCobranza() })
  documentosList = computed(() => this.rxDocumentos.value() || [])
  rxBanco = rxResource({ loader: () => this.recursosCxcService.getOperacionesBancarias() })
  bancoList = computed(() => {
    const bancos = this.rxBanco.value() || [];

    return [
      { codban: 0, descri: 'NO DEFINIDO' },
      ...bancos
    ];
  });
  protestoList =[{codigo: 0, descri: 'NO'},{codigo: 1,descri: 'SI'}]
  monedaList = this.sesion.getMonedas()
  vendedoresList = this.sesion.getVendedores()
  rxUbicaciones = rxResource({ loader: () => this.ubicacionesService.findAll() })
  ubicacionesList = computed(() => this.rxUbicaciones.value() || [])
  operacionesList = OPERACIONES_LIST
  sender = {
    numint:null,
    codcli:'',
    tipdoc: null,
    serie: '',
    numero: '',
    docume:'',
    femisi: this.recursosService.getFechaActual(),
    fvenci: this.recursosService.getFechaActual(),
    refere01:'',
    codban: 0,
    tipmon: 'PEN',
    operac:0,
    numbco: '',
    protes: 0,
    importe: null,
    tipcam: null,
    saldo: null,
    codven: this.vendedoresList[0]?.codven || '',
    codubi: null,
    swmigra: '',
    codsuc: null,
    periodo: null,
    mes:null,
    saldomn: null,
    saldome: null,
    importemn: null,
    importeme: null,
    saldo_ori: null,
    cuenta:'',
    dh:'',
    razonc:'',
    disabledcuenta: false,
    disabledcodcli: false
  }
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    const width = event.target.innerWidth;
    this.wlabelCuenta.set(width < 992 ? 120 : 55)
  }
  emitData = output<void>()
  constructor(){
    effect(() => {
      const documentos = this.documentosList()
      if(documentos?.length){
        const firstDoc = documentos[0]
        this.sender.tipdoc = firstDoc.tipdoc
        this.sender.dh = firstDoc.dh
      }
    })
    effect(() => {
      const ubicaciones = this.ubicacionesList()
      if(ubicaciones?.length){
        const firstUbicacion = ubicaciones[0]
        this.sender.codubi = firstUbicacion?.codubi || null
      }
    })
  }

  ngOnInit(): void {
    this.tipoCambioAutomaticoService.obtenerTipoCambio(this.sender.femisi, () => this.sender)
  }
  onContinuar(){
    if(!this.sender.codcli){
       this.toast.warning('Advertencia', "Debe ingresar un cliente")
       return;
    }
    if(!validarVacioAndNull(this.sender.importe)){
      this.toast.warning('Advertencia', "Debe ingresar un importe")
      return;
    }
    if(!validarVacioAndNull(this.sender.tipcam)){
      this.toast.warning('Advertencia','Debe ingresar el tipo de cambio')
      return;
    }
    if(!validarVacioAndNull(this.sender.saldo)){
      this.toast.warning('Advertencia','Debe ingresar el saldo')
      return;
    }
    const isPen = this.sender.tipmon == 'PEN'
    const importeMN = isPen ? this.sender.importe : this.sender.importe * this.sender.tipcam
    const importeME = isPen ? this.sender.importe / this.sender.tipcam : this.sender.importe
    const saldomn = isPen ? this.sender.saldo : this.sender.saldo * this.sender.tipcam
    const saldome = isPen ? this.sender.saldo / this.sender.tipcam : this.sender.saldo
    const femisiDate = new Date(this.sender.femisi)
    const dataToSend = {
      ...this.sender,
      importemn: formatFloat(importeMN, 3),
      importeme: formatFloat(importeME, 3),
      saldomn: formatFloat(saldomn, 3),
      saldome: formatFloat(saldome, 3),
      swmigra: 'S',
      codsuc: this.sesion.getSucursalSelected(),
      periodo: femisiDate.getFullYear(),
      mes: femisiDate.getMonth() + 1,
      saldo: cleanNumber(this.sender.saldo),
      saldo_ori: cleanNumber(this.sender.saldo_ori),
      importe: cleanNumber(this.sender.importe),
      tipcam: cleanNumber(this.sender.tipcam)
    }
    const accion$ = this.isEdit() ? this.saldosMigradosCxcService.update(dataToSend) : this.saldosMigradosCxcService.save(dataToSend)
    accion$.subscribe({
      next: () => {
        this.toast.success('Éxito', `Se ha ${this.isEdit() ? 'actualizado' : 'registrado'} el saldo correctamente`)
        this.emitData.emit()
      },
      error: (err) => {
        console.error(err)
        this.toast.error('Error', 'Ocurrió un error al registrar el saldo')
      }
    })
  }
  onBlurSaldoOri(){
    const saldoOri = cleanNumber(this.sender.saldo_ori || 0)
    this.sender.saldo = formatNumber(this.decimalPipe, saldoOri, '1.2-2')
  }
}
