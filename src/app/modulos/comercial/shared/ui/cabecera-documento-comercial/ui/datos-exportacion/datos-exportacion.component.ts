import { DecimalPipe } from '@angular/common';
import { Component, computed, HostListener, inject, input, linkedSignal, model, signal } from '@angular/core';
import { AlertService, InputComponent, InputRadioComponent } from 'ng-components-tsi';
import { cleanNumber, formatNumber, ItemGenerico } from 'shared-tsi';

@Component({
  selector: 'app-datos-exportacion',
  imports: [InputRadioComponent, InputComponent],
  templateUrl: './datos-exportacion.component.html',
  styleUrl: './datos-exportacion.component.scss'
})
export class DatosExportacionComponent {
  private readonly alertService = inject(AlertService);
  private readonly decimalPipe = inject(DecimalPipe);
  importeTotal = input<number | null>(null);
  swtrans = model<number | string | null>(null);
  seguro = model<number | string | null>(null);
  flete = model<number | string | null>(null);
  gasadu = model<number | string | null>(null);
  importeTotalFormat = computed(() => {
    const importeTotal = this.importeTotal();
    return importeTotal !== null ? this.decimalPipe.transform(importeTotal, '1.2-2') : '0.00';
  });
  sumaExportacion = computed(() => {
    const seguro = cleanNumber(this.seguro() || 0);
    const flete = cleanNumber(this.flete() || 0);
    const gasadu = cleanNumber(this.gasadu() || 0);
    return seguro + flete + gasadu;
  });

  private _sumaExportacionPorSwtrans = computed(() => {
    const swtrans = this.swtrans();
    if (swtrans === 1) {
      return this.importeTotal();
    }
    return this.sumaExportacion() + (this.importeTotal() || 0);
  });

  private _excedeImporteTotal = computed(() => {
    const importeTotal = this.importeTotal();
    return importeTotal !== null && this.sumaExportacion() > importeTotal;
  });

  totalCalculado = linkedSignal(() => {
    const excedeImporteTotal = this._excedeImporteTotal();
    if (excedeImporteTotal) {
      return formatNumber(this.decimalPipe, this.sumaExportacion());
    }
    return formatNumber(this.decimalPipe, this._sumaExportacionPorSwtrans());
  });

  wlabel = 120;
  swtransList: ItemGenerico[] = [
    { codigo: 1, descri: 'Sí' },
    { codigo: 0, descri: 'No' }
  ]
  isResponsive = signal(window.innerWidth < 768);
  responsiveWlabel = computed(() => this.isResponsive() ? this.wlabel : 0);


  @HostListener('window:resize')
  onResize() {
    this.isResponsive.set(window.innerWidth < 768);
  }

  onChangeSwtrans() {
    this.totalCalculado.set(formatNumber(this.decimalPipe, this._sumaExportacionPorSwtrans()));
  }
  onChangeImporteTotal() {
    if (!this._excedeImporteTotal()) return;
    this.alertService.showErrorAlert(
      'La sumatoria del Flete, Seguro y Aduanas no pueden ser mayor a la base del comprobante.'
    );
    this.seguro.set('0.00');
    this.flete.set('0.00');
    this.gasadu.set('0.00');
  }


}
