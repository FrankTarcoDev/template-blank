import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { AlertErrorService, ButtonComponent, InputComponent, MdGenericoComponent, TableData, TableSimpleComponent, DobleInputComponent } from 'ng-components-tsi';
import { datatableDetalleLetraDinamica } from './utils/datatable';
import { addDays, diffDays, extractYMD, getDayName } from '@contabilidad/shared/utils/funciones';
import { formatFloat, validaArray } from 'shared-tsi';
import { DecimalPipe } from '@angular/common';
import { rxResource } from '@angular/core/rxjs-interop';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { EMPTY } from 'rxjs';
import { PlanillaCxpService } from '@cuentas-pagar/planilla/planilla-shared/data-access/planilla-cxp.service';

@Component({
  selector: 'app-md-register-letra-dinamica',
  imports: [MdGenericoComponent, InputComponent, TableSimpleComponent, ButtonComponent, DecimalPipe, DobleInputBuscarComponent, DobleInputComponent],
  templateUrl: './md-register-letra-dinamica.component.html'
})
export class MdRegisterLetraDinamicaComponent {
  private recursosCxcService = inject(RecursosCxcService)
  private alertErrorService = inject(AlertErrorService)
  private modalActive = inject(NgbActiveModal)
  private readonly planillaCxpService = inject(PlanillaCxpService);
  
  monedaPlanilla: string = 'PEN'
  simboloMoneda = computed(() => this.monedaPlanilla == 'PEN' ? 'S/.' : '$.')
  wlabel = 120
  cantLetras = signal(null)
  intervalo = signal(null)
  fechainicio = signal(null)
  cuenta = signal(null)
  codcli = signal(null)
  doc_razonc = signal(null)
  tipdoc = signal(null)
  destipdoc = signal(null)
  key = signal(null)
  tipcam: number
  difMN = 0
  difME = 0
  totalDocumentosCxC = computed(() => (this.monedaPlanilla == 'PEN' ? this.difMN : this.difME) * -1)
  totalDocumentosCxP = computed(() => (this.monedaPlanilla == 'PEN' ? this.difMN : this.difME))
  totalDocumentos = computed(() => ['cxp', 'letras'].includes(this.key()) ? this.totalDocumentosCxP() : this.totalDocumentosCxC())
  totalLetras = computed(() => this.letras().reduce((acc, curr) => acc + Number(curr.importe), 0))
  diferencia = computed(() => this.totalDocumentos() - this.totalLetras())
  inputs = viewChild<TemplateRef<any>>('inputTable')
  tableHeader = signal<TableData[]>(datatableDetalleLetraDinamica)
  tableInputs = ['dias', 'fecha', 'referencia', 'importe']
  letras = signal<any[]>([])
  rxDocumentoLetra = rxResource({
    loader: () => this.recursosCxcService.getDocumentosCobranzaByTipdoc(5)
  });
  isDisabledGenerar = computed(() => {
    if (this.key() === 'cxp') {
      return !this.cantLetras() || !this.intervalo() || !this.codcli() || !this.tipdoc();
    }
    return !this.cantLetras() || !this.intervalo();
  });

  rxDocumentosVarios = rxResource({
    request: this.key,
    loader: () => {
      const key = this.key()
      return key === 'cxp' ? this.planillaCxpService.getDocumentosVariosCargo() : EMPTY
    },
  });
  documentosVariosList = computed(() => this.rxDocumentosVarios.value() || [])

  constructor() {
    effect(() => {
      if (this.inputs()) {
        this.tableHeader.update(current => current.map(col => this.tableInputs.includes(col.fieldname) ?
          { ...col, template: this.inputs(), ...(col.fieldname == 'importe' && { caption: `${col.caption} ${this.simboloMoneda()}` }) } : col))
      }

      if(this.key() == 'letras') {
        this.tableHeader.update(current => current.filter(col => col.fieldname !== 'referencia'))
      }
    })

    effect(() => {
      const docLetra = this.rxDocumentoLetra.value();
      if (!docLetra?.clases?.length) return;

      const cuenta = docLetra.clases.find(
        c => c.clase == 70 && c.moneda == this.monedaPlanilla
      )?.codigo ?? null;

      this.cuenta.set(cuenta)
    })
  }

  generateLetras() {
    const { year, month, day } = extractYMD(this.fechainicio())
    let acumDias = 0
    const letrasGeneradas: any = Array.from({ length: this.cantLetras() }, (_, i) => {

      acumDias += Number(this.intervalo())
      const fecha = new Date(year, month - 1, day)
      fecha.setDate(fecha.getDate() + acumDias)
      const fechaString = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`

      const esPen = this.monedaPlanilla == 'PEN'

      const total = this.totalDocumentos()
      let montoBase = total / this.cantLetras()
      montoBase = formatFloat(montoBase, 2)
      const isLast = i == this.cantLetras() - 1
      let importe = montoBase
      if (isLast) {
        importe = formatFloat(total - (montoBase * (this.cantLetras() - 1)), 2)
      }

      const impor01 = esPen ? importe : importe * this.tipcam
      const impor02 = esPen ? importe / this.tipcam : importe


      return {
        item: i + 1,
        dias: acumDias,
        fecha: fechaString,
        semana: getDayName(fechaString),
        referencia: '',
        importe: importe,
        impor01: formatFloat(impor01, 2),
        impor02: formatFloat(impor02, 2),
        moneda: this.monedaPlanilla,
        tipcam: this.tipcam,
        femisi: this.fechainicio(),
        cuenta: this.cuenta(),
        dh: 'D'
      }
    })

    if (this.key() == 'cxp') {
      letrasGeneradas.forEach(letra => {
        letra.codcli = this.codcli();
        letra.tipdoc = this.tipdoc();
        letra.doc_razonc = this.doc_razonc();
      });
    }
    this.letras.set(letrasGeneradas)

  }
  onBlurDias(row: any) {
    this.letras.update(current => current.map(r => {
      if (r.item == row.item) {
        const nuevaFecha = addDays(this.fechainicio(), row.dias)
        return { ...r, fecha: nuevaFecha, semana: getDayName(nuevaFecha) }
      }
      return r
    }))
  }
  onBlurFecha(row: any) {
    const dias = diffDays(this.fechainicio(), row.fecha)
    this.letras.update(current => current.map(r => {
      if (r.item == row.item) {
        return { ...r, dias, semana: getDayName(row.fecha) }
      }
      return r
    }))
  }
  onBlurImporte(row: any) {
    this.letras.update(current => current.map(r => {
      if (r.item == row.item) {
        const esPen = this.monedaPlanilla == 'PEN'
        const impor01 = esPen ? row.importe : row.importe * this.tipcam
        const impor02 = esPen ? row.importe / this.tipcam : row.importe
        return { ...r, impor01, impor02 }
      }
      return r
    }))
  }
  onContinuar() {
    if (!validaArray(this.letras())) {
      this.alertErrorService.mostrarModalError('Debe generar al menos una letra')
      return
    }
    this.modalActive.close(this.letras())
  }
}
