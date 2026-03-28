import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, HostListener, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TipoCambioAutomaticoService } from '@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { UbicacionesService } from '@contabilidad/configuracion/ubicaciones/data-access/ubicaciones.service';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';
import { SaldosMigradosCxcService } from '@cuentas-cobrar/soporte/actualiza-saldos-migrados/data-access/saldos-migrados-cxc.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SesionService } from 'core-tsi';
import { ToastService, InputComponent, DobleInputComponent, MdGenericoComponent, showError, AlertErrorService } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { cleanNumber, formatFloat, formatNumber, getValueOfList, validarVacioAndNull } from 'shared-tsi';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SaldosMigradosCxpService } from '@cuentas-pagar/soporte/actualizacion-saldos-migrados/data-access/saldos-migrados-cxp.service';

@Component({
  selector: 'app-md-registro-saldo-cxp',
  imports: [InputComponent, DobleInputBuscarComponent, DobleInputComponent, MdGenericoComponent],
  templateUrl: './md-registro-saldo-cxp.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MdRegistroSaldoCxp {
  private readonly sesion = inject(SesionService)
  private readonly recursosService = inject(RecursosService)
  private readonly tipoCambioAutomaticoService = inject(TipoCambioAutomaticoService)
  private recursosCuentaCobrarPagarService = inject(RecursosCuentaCobrarPagarService);
  private readonly toast = inject(ToastService)
  private readonly decimalPipe = inject(DecimalPipe)
  private readonly activeModal = inject(NgbActiveModal)
  private alertErrorService = inject(AlertErrorService)
  private readonly saldosService = inject(SaldosMigradosCxpService)

  wlabel = signal(120)
  wlabelCuenta = signal(window.innerWidth < 992 ? 120 : 55)
  isEdit = signal<boolean>(false)
  title = computed(() => `${this.isEdit() ? 'Editar' : 'Nuevo'} saldo de cuentas por cobrar`)

  rxDocumentos = rxResource({ loader: () => this.recursosCuentaCobrarPagarService.getTipoDocumentoForServiceV2('') })
  documentosList = computed(() => this.rxDocumentos.value() || [])

  monedaList = this.sesion.getMonedas()

  sender = {
    tipo: 999,
    docu: null,
    codcli: '',
    tipdoc: '',
    serie: '',
    numero: '',
    femisi: this.recursosService.getFechaActual(),
    fvenci: this.recursosService.getFechaActual(),
    refere01: '',
    tipmon: "PEN",
    importe: null,
    tipcam: null,
    swmigra: "S",
    codsuc: null,
    periodo: null,
    mes: null,
    importemn: null,
    importeme: null,
    dh: '',
    cuenta: '',
    saldo: null,
    razonc: '',
    disabledcuenta: false,
    disabledcodcli: false
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    const width = event.target.innerWidth;
    this.wlabelCuenta.set(width < 992 ? 120 : 55)
  }

  constructor() {
    effect(() => {
      const documentos = this.documentosList()
      if (documentos?.length) {
        const firstDoc = documentos[0]
        this.sender.tipdoc = firstDoc.codigo
        this.sender.dh = firstDoc.dh
      }
    })
  }

  ngOnInit(): void {
    this.tipoCambioAutomaticoService.obtenerTipoCambio(this.sender.femisi, () => this.sender)
  }

  onBlurSaldo() {
    const saldo = cleanNumber(this.sender.importe || 0)
    this.sender.saldo = formatNumber(this.decimalPipe, saldo, '1.2-2')
  }

  onChangeTipdoc() {
    const documento = getValueOfList(this.documentosList(), this.sender.tipdoc, 'codigo')
    this.sender.dh = documento?.dh ?? null
  }

  onContinuar() {

    if (!this.validations()) return

    const isPen = this.sender.tipmon == 'PEN'
    const importeMN = isPen ? this.sender.importe : this.sender.importe * this.sender.tipcam
    const importeME = isPen ? this.sender.importe / this.sender.tipcam : this.sender.importe
    const femisiDate = new Date(this.sender.femisi)

    const dataToSend = {
      tipo: this.sender.tipo,
      docu: this.sender.docu,
      codcli: this.sender.codcli,
      tipdoc: this.sender.tipdoc,
      serie: this.sender.serie,
      numero: this.sender.numero,
      femisi: this.sender.femisi,
      fvenci: this.sender.fvenci,
      refere01: this.sender.refere01,
      tipmon: this.sender.tipmon,
      dh: this.sender.dh,
      cuenta: this.sender.cuenta,
      razonc: this.sender.razonc,
      importemn: formatFloat(importeMN, 3),
      importeme: formatFloat(importeME, 3),
      swmigra: 'S',
      codsuc: this.sesion.getSucursalSelected(),
      periodo: femisiDate.getFullYear(),
      mes: femisiDate.getMonth() + 1,
      saldo: cleanNumber(this.sender.saldo),
      importe: cleanNumber(this.sender.importe),
      tipcam: cleanNumber(this.sender.tipcam)
    }

    this.isEdit() ? this.actualizarSaldosMigrados(dataToSend) : this.crearSaldosMigrados(dataToSend)
  }

  private crearSaldosMigrados(send: any) {

    this.recursosCuentaCobrarPagarService.obtenerCuenta(this.sender.tipdoc, this.sender.codcli, this.sender.tipmon).subscribe({
      next: (res) => {
        const { status, object, message } = res
        if (status != 1) {
          this.alertErrorService.mostrarModalError(message)
          return;
        }

        const cuenta = object;

        send.cuenta = cuenta

        this.saldosService.save(send).subscribe({
          next: () => {
            this.toast.success('Éxito', 'Se ha registrado el saldo correctamente')
            this.activeModal.close(send)
          },
          error: (err) => {
            console.error(err)
            this.toast.error('Error', 'Ocurrió un error al registrar el saldo')
          }
        })
      },
      error: () => {
        this.alertErrorService.mostrarModalError('No hay cuenta configurada.')
      }
    })
  }

  private actualizarSaldosMigrados(send: any) {
    this.saldosService.update(send).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se ha actualizado el saldo correctamente')
        this.activeModal.close(send)
      },
      error: (err) => {
        console.error(err)
        this.toast.error('Error', 'Ocurrió un error al registrar el saldo')
      }
    })
  }

  private validations(): boolean {

    if (!this.sender.docu) {
      this.toast.warning('Advertencia', "Debe ingresar un N° interno")
      return false;
    }
    if (!this.sender.codcli) {
      this.toast.warning('Advertencia', "Debe ingresar un cliente")
      return false;
    }
    if (!this.sender.serie) {
      this.toast.warning('Advertencia', "Debe ingresar una serie")
      return false;
    }
    if (!this.sender.numero) {
      this.toast.warning('Advertencia', "Debe ingresar un número")
      return false;
    }
    if (!this.sender.fvenci) {
      this.toast.warning('Advertencia', "Debe ingresar una fecha de vencimiento")
      return false;
    }
    if (!validarVacioAndNull(this.sender.importe)) {
      this.toast.warning('Advertencia', "Debe ingresar un importe")
      return false;
    }
    if (!validarVacioAndNull(this.sender.tipcam)) {
      this.toast.warning('Advertencia', 'Debe ingresar el tipo de cambio')
      return false;
    }
    if (!validarVacioAndNull(this.sender.saldo)) {
      this.toast.warning('Advertencia', 'Debe ingresar el saldo')
      return false;
    }

    return true
  }

  onChangeVencimiento() {
    if (this.sender.fvenci < this.sender.femisi) {
      showError(this.toast, 'La fecha de vencimiento no puede ser menor a la fecha de emisión')
      this.sender.fvenci = '';
    }
  }
}