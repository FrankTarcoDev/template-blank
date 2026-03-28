import { DecimalPipe } from '@angular/common';
import { Component, computed, HostListener, inject, linkedSignal, signal } from '@angular/core';
import { PlanillaBancosService } from '@cuentas-cobrar/planilla-bancos/data-access/planilla-bancos.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, DobleInputComponent, InputComponent, ListOptionComponent, MdGenericoComponent } from 'ng-components-tsi';
import { cleanNumber, formatNumber } from 'shared-tsi';

@Component({
  selector: 'app-md-renovar-letra',
  imports: [MdGenericoComponent,DobleInputComponent,InputComponent,ListOptionComponent],
  templateUrl: './md-renovar-letra.component.html',
  styles: ``
})
export class MdRenovarLetraComponent {
  private readonly decimalPipe = inject(DecimalPipe)
  private readonly planillaBancosService = inject(PlanillaBancosService)
  private readonly activeModal = inject(NgbActiveModal)
  private readonly alertErrorService = inject(AlertErrorService)
  isEdit = signal(false)
  wlabel = signal(120)
  wlabelCalculo = signal(window.innerWidth < 992 ? 120 : 60)
  @HostListener('window:resize', ['$event'])
  onResize() {
    this.wlabelCalculo.set(window.innerWidth < 992 ? 120 : 60)
  }
  title = computed(() => `${this.isEdit() ? 'Editar' : 'Nueva'} Letra`)
  sender = {
    codcli: '',
    doc_razonc: '',
    codacep: '',
    doc_razonc_acep: '',
    numdoc: null,
    fvenci:'',
    operac: null,
    desoperac :'',
    importe: 0,
    doc_saldo: 0,
    codaval01:'',
    doc_razonc_aval01:'',
    codaval02:'',
    doc_razonc_aval02:'',
    refere:'',
    tipdoc:null
  }
   calculoList = [
    { codigo: 'O', descri: 'Original', id: 'original' },
    { codigo: 'S', descri: 'Saldo', id: 'saldo' }
  ]
  porcentaje = signal<string>('50.00')
  calculo = signal<string>('O')
  private calculoBase = computed(() => {
    const porcentajeNum = parseFloat(this.porcentaje()) || 0
    const importeRaw = this.calculo() == 'O'
      ? this.sender.importe
      : this.sender.doc_saldo

    const importeNum = cleanNumber(importeRaw) || 0
    const saldoPagarNum = (importeNum * porcentajeNum) / 100

    return {
      importeNum,
      saldoPagarNum,
      renovacionNum: importeNum - saldoPagarNum
    }
  })

  renovacion = linkedSignal<string>(() =>
    formatNumber(this.decimalPipe, this.calculoBase().renovacionNum)
  )

  saldoPagar = linkedSignal<string>(() =>
    formatNumber(this.decimalPipe, this.calculoBase().saldoPagarNum)
  )
  onContinuar(){
    if(this.isEdit()) {
      this.activeModal.close(this._buildLetra())
      return;
    }
    this.planillaBancosService.getCorrelativo(Number(this.sender.tipdoc), Number(this.sender.numdoc)).subscribe({
      next: (correlativo) => {
        this.activeModal.close(this._buildLetra(correlativo))
      },
      error: () => {
        this.alertErrorService.mostrarModalError('No se pudo generar el correlativo de la letra a renovar')
      }
    })
  }
  private _buildLetra(numdoc?: number) {
    return {
      ...this.sender,
      importe: cleanNumber(this.renovacion()),
      saldo: cleanNumber(this.saldoPagar()),
      ...(numdoc && { numdoc })
    };
  }
  onBlurRenovacion(){
    const renovacionNum = cleanNumber(this.renovacion()) || 0
    const importeNum = this.calculo() == 'O'
      ? this.sender.importe
      : this.sender.doc_saldo
    const importeNumClean = cleanNumber(importeNum) || 0
    const saldoPagarNum = importeNumClean - renovacionNum
    this.renovacion.set(formatNumber(this.decimalPipe, renovacionNum))
    this.saldoPagar.set(formatNumber(this.decimalPipe, saldoPagarNum))
  }
}
