import { inject, Injectable } from '@angular/core';
import { AlertService, configModal, ToastService } from 'ng-components-tsi';
import { TipoCambioService } from './tipo-cambio.service';
import { TipoCambioManagerService } from './tipo-cambio-manager.service';
import { esFechaMayorActual, formatDateToDDMMYYYY } from 'shared-tsi';
import { concatMap, firstValueFrom } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TipoCambioImportSunatResponse, TipoCambioListResponse } from '@tipo-cambio/models/tipo-cambio-response.model';

@Injectable({
  providedIn: 'root',
})
export class TipoCambioAutomaticoService {
  private tipoCambioService = inject(TipoCambioService);
  private tipoCambioManager = inject(TipoCambioManagerService);

  private readonly modalService = inject(NgbModal);
  private readonly alertService = inject(AlertService);
  private readonly toast = inject(ToastService);

  obtenerTipoCambio(fecha: string, document: any): void {
    let html = `<div style='font-weight: 400;' class='text-dark'>No hay tipo de cambio para la<br> Fecha: <b> ${formatDateToDDMMYYYY(
      fecha
    )}</b></div>`;
    const { codmon, moneda } = document();
    const isEuros = codmon == 'EUR' || moneda == 'EUR';
    this.tipoCambioService.getTipoCambio(fecha, isEuros).subscribe({
      next: (res) => {
        if (res) {
          document().tipcam = Number(res.venta ?? 0).toFixed(3);
          return;
        }
        if (esFechaMayorActual(fecha)) {
          this.alertService.alertaHTML(html, 'warning');
          document().tipcam = '0.00';
          return;
        }
        this.alertService
          .openConfirmDialogMultipleActions({ content: html, type: 'warning' })
          .then((result) => {
            this.accionTipoCambio(result, fecha, document, isEuros);
          });
      },
      error: () => {
        if (esFechaMayorActual(fecha)) {
          this.alertService.alertaHTML(html, 'warning');
          document().tipcam = '0.00';
          return;
        }
        this.alertService
          .openConfirmDialogMultipleActions({ content: html, type: 'warning' })
          .then((result) => {
            this.accionTipoCambio(result, fecha, document, isEuros);
          });
      },
    });
  }

  async obtenerTipoCambioNormal(
    fecha: string,
    moneda: string = 'PEN'
  ): Promise<string> {
    let html = `<div style='font-weight: 400;' class='text-dark'>No hay tipo de cambio para la<br> Fecha: <b> ${formatDateToDDMMYYYY(fecha)}</b></div>`;
    const isEuros = moneda == 'EUR';

    let res: any;
    try {
      res = await firstValueFrom(
        this.tipoCambioService.getTipoCambio(fecha, isEuros)
      );
    } catch {
      res = null;
    }

    if (res) {
      return Number(res.venta ?? 0).toFixed(3);
    }

    if (esFechaMayorActual(fecha)) {
      this.alertService.alertaHTML(html, 'warning');
      return '0.000';
    }

    const result = await this.alertService.openConfirmDialogMultipleActions({
      content: html,
      type: 'warning',
    });

    return await this.accionTipoCambioNormal(fecha, isEuros, result);
  }

  private async accionTipoCambioNormal(
    fecha: string,
    isEuros: boolean,
    result: string
  ): Promise<string> {
    if (result == 'sunat') {
      try {
        const importado = await firstValueFrom(
          this.tipoCambioManager.importarSunat(fecha)
        );

        const sender: TipoCambioListResponse = {
          fecha: importado.fecha,
          compra: importado.compra,
          venta: importado.venta,
          fventa: importado.venta,
          fcompra: importado.compra,
          hmoneda: 'PEN',
          moneda: isEuros ? 'EUR' : 'USD',
        };

        await firstValueFrom(this.tipoCambioService.save(sender));

        this.toast.success('Éxito', 'Se creó el tipo de cambio desde SUNAT.');

        return Number(sender.venta ?? 0).toFixed(3);
      } catch (e) {
        this.toast.error('Error', 'Ocurrió un error al importar desde SUNAT.');
        return '0.000';
      }
    }

    if (result == 'manual') {

      const {MdRegisterTipoCambioComponent} = await import('../features/md-register-tipo-cambio/md-register-tipo-cambio.component')
      const modalRef = this.modalService.open(
        MdRegisterTipoCambioComponent,
        configModal('md')
      );
      modalRef.componentInstance.accion.set('nuevo');
      modalRef.componentInstance.sender.fecha = fecha;

      try {
        const valor = await modalRef.result;
        return Number(valor ?? 0).toFixed(3);
      } catch {
        return '0.000';
      }
    }

    return '0.000';
  }

  async accionTipoCambio(
    result: string,
    fecha: string,
    document: any,
    isEuros?: boolean
  ) {
    if (result == 'sunat') {
      let sender: TipoCambioListResponse = {};
      sender.fecha = fecha;
      this.tipoCambioManager
        .importarSunat(fecha)
        .pipe(
          concatMap((res: TipoCambioImportSunatResponse) => {
            sender.compra = res.compra;
            sender.fecha = res.fecha;
            sender.venta = res.venta;
            sender.fventa = res.venta;
            sender.fcompra = res.compra;
            sender.hmoneda = 'PEN';
            sender.moneda = isEuros ? 'EUR' : 'USD';
            return this.tipoCambioService.save(sender);
          })
        )
        .subscribe({
          next: () => {
            document().tipcam = Number(sender.venta ?? 0).toFixed(3);
            this.toast.success(
              'Éxito',
              'Se creó el tipo de cambio desde SUNAT.'
            );
          },
          error: () => {
            this.toast.error(
              'Error',
              'Ocurrió un error al importar el tipo de cambio desde SUNAT.'
            );
          },
        });
      return;
    }

    if (result == 'manual') {
      const {MdRegisterTipoCambioComponent} = await import('../features/md-register-tipo-cambio/md-register-tipo-cambio.component')

      const _modal = this.modalService.open(MdRegisterTipoCambioComponent,configModal('md'));
      _modal.componentInstance.accion.set('nuevo');
      _modal.componentInstance.sender.fecha = fecha;
      _modal.result
        .then((res) => {
          if (res) document().tipcam = Number(res ?? 0).toFixed(3);
        })
        .catch(() => {});
      return;
    }
    if (result == 'aceptar' || result == 'cancelado') {
      document().tipcam = '0.00';
    }
  }
}
