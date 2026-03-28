import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { InputComponent, MdGenericoComponent, DobleInputComponent, AlertErrorService, showError, ToastService } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { rxResource } from '@angular/core/rxjs-interop';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RecursosService } from '@shared/data-access/recursos.service';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { SesionService } from 'core-tsi';
import { calcularImportesYTipoCambio } from '@cuentas-cobrar/planilla-shared/utils/funciones';
import { DecimalPipe } from '@angular/common';
import { cleanNumber, formatNumber } from 'shared-tsi';

@Component({
  selector: 'app-md-nota-contable',
  imports: [InputComponent, DobleInputBuscarComponent, MdGenericoComponent, DobleInputComponent],
  templateUrl: './md-nota-contable.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MdNotaContable {
  private recursosCuentaCobrarPagarService = inject(RecursosCuentaCobrarPagarService);
  private readonly toast = inject(ToastService)
  private alertErrorService = inject(AlertErrorService)
  private recursos = inject(RecursosService)
  private activeModal = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private decimalPipe = inject(DecimalPipe)

  isEdit: boolean = false;
  wlabel = 130
  monedaPlanilla: string = 'PEN'
  tipcam: number = 0

  sender = {
    item: null,
    codcli: '',
    doc_razonc: '',
    disabledcodcli: false,
    tipdoc: 'NC',
    series: 0,
    importe: null,
    importeMN: null,
    importeME: null,
    refere: '',
    refere02: '',
    femisi: null,
    fvenci: this.recursos.getFechaActual(),
    tipmon: this.monedaPlanilla,
    tcamb01: null,
    tcamb02: null,
    dia: 0
  }

  monedaList = this.sesion.getMonedas()

  rxDocumentos = rxResource({
    loader: () => this.recursosCuentaCobrarPagarService.getTipoDocumentoForServiceV2('')
  })

  documentosList = computed(() => this.rxDocumentos.value() || [])

  onChangeVencimiento() {
    if (this.sender.fvenci < this.sender.femisi) {
      this.alertErrorService.mostrarModalError('La fecha de vencimiento no puede ser menor a la fecha de emisión');
      this.sender.fvenci = null;
      return;
    }

    const dias = this.calcularDiasEntreFechas(this.sender.femisi, this.sender.fvenci);
    this.sender.dia = dias;
  }

  private calcularDiasEntreFechas(fechaInicio: string, fechaFin: string): number {
    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);
    const diferenciaTiempo = fin.getTime() - inicio.getTime();
    return Math.ceil(diferenciaTiempo / (1000 * 60 * 60 * 24));
  }

  onChangeDias() {
    if (!this.sender.dia) return;

    this.sender.fvenci = this.calcularFechaVencimiento(this.sender.femisi, this.sender.dia);
  }

  private calcularFechaVencimiento(femisi: string, dias: number): string {
    const diasNumero = Number(dias);

    const [year, month, day] = femisi.split('-').map(Number);
    const fecha = new Date(year, month - 1, day);

    fecha.setDate(fecha.getDate() + diasNumero);

    const y = fecha.getFullYear();
    const m = String(fecha.getMonth() + 1).padStart(2, '0');
    const d = String(fecha.getDate()).padStart(2, '0');

    return `${y}-${m}-${d}`;
  }

  onChangeImporte() {
    const { importeMN, importeME, tipcamMN, tipcamME } = calcularImportesYTipoCambio(this.sender.importe, this.sender.tipmon, +this.tipcam)
    this.sender.importeMN = formatNumber(this.decimalPipe, importeMN)
    this.sender.importeME = formatNumber(this.decimalPipe, importeME)
    this.sender.tcamb01 = formatNumber(this.decimalPipe, tipcamMN)
    this.sender.tcamb02 = formatNumber(this.decimalPipe, tipcamME)
  }

  onContinuar() {
    if (!this.validations()) return
    this.recursosCuentaCobrarPagarService.obtenerCuenta(this.sender.tipdoc, this.sender.codcli, this.sender.tipmon).subscribe({
      next: (res) => {
        const { status, object, message } = res
        if (status != 1) {
          this.alertErrorService.mostrarModalError(message)
          return;
        }
        const cuenta = object;
        const dataSend: any = {
          ...this.sender,
          cuenta,
          importe: cleanNumber(this.sender.importe),
          importeMN: cleanNumber(this.sender.importeMN),
          importeME: cleanNumber(this.sender.importeME),
          tcamb01: cleanNumber(this.sender.tcamb01),
          tcamb02: cleanNumber(this.sender.tcamb02),
          tipcam: cleanNumber(this.tipcam)
        }
        this.activeModal.close(dataSend)
      },
      error: () => {
        this.alertErrorService.mostrarModalError('No hay cuenta configurada.')
      }
    })
  }

  private validations(): boolean {
    if (!this.sender.codcli) return showError(this.toast, 'El cliente es obligatorio')
    if (!this.sender.tipdoc) return showError(this.toast, 'El tipo de documento es obligatorio')
    if (!this.sender.importe) return showError(this.toast, 'El importe es obligatorio')
    if (!this.sender.femisi) return showError(this.toast, 'Ingresar una fecha de emision valida')
    if (!this.sender.fvenci) return showError(this.toast, 'Ingresar una fecha de vencimiento valida')
    return true
  }
}