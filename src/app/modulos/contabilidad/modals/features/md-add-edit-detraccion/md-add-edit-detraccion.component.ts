import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TfactorService } from '@configuracion/tfactor/data-access/tfactor.service';
import { Tfactor } from '@configuracion/tfactor/models/tfactor.';
import { IDetraccion } from '@contabilidad/registro-compras/models/detraccion.store.interface';
import { PROVEEDOR_ADQUIRIENTE } from '@contabilidad/shared/utils/constantes';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { MdGenericoComponent, DobleInputComponent, ListOptionComponent, handleResource, InputComponent } from "ng-components-tsi";
import { cleanNumber, formatNumber } from 'shared-tsi';

@Component({
  selector: 'app-md-add-edit-detraccion',
  imports: [MdGenericoComponent, DobleInputComponent, ListOptionComponent, InputComponent],
  templateUrl: './md-add-edit-detraccion.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MdAddEditDetraccionComponent {

  private readonly tfactorService = inject(TfactorService)
  private readonly sesion = inject(SesionService)
  private readonly modalService = inject(NgbActiveModal)
  private readonly decimalPipe = inject(DecimalPipe)

  title = 'Actualizar información de detracción'
  wlabel = 170
  padding = 'pb-1'
  width = 'col-lg-10'

  readonly:boolean = false

  tipoProveedorList = PROVEEDOR_ADQUIRIENTE
  FACTOR_TASA_DETRACCION = 64
  FACTOR_OPERACION = 300
  FACTOR_BYS = 301

  rxTasa = handleResource(() => this.tfactorService.findAll(this.FACTOR_TASA_DETRACCION))
  rxOperacion = handleResource(() => this.tfactorService.findAll(this.FACTOR_OPERACION))
  rxBys = handleResource(() => this.tfactorService.findAll(this.FACTOR_BYS))

  lstTasa = computed(() => this.rxTasa.value() ?? [])
  lstOperacion = computed(() => this.rxOperacion.value() ?? [])
  lstBys = computed(() => this.rxBys.value() ?? [])

  lstIdentidades = this.sesion.getIdentidades()
  lstDocumes = this.sesion.getValue('tDocumes',[])
  sender: IDetraccion = {}

  private readonly detracCache = new Map<string, Tfactor>();
  changeDetraccion = () => {
    const detrac = this.getDetraccion(this.sender.tdetrac)
    if (!detrac) return;
    const { moneda, importe, tipcam } = this.sender
    const monto = formatNumber(this.decimalPipe, this.calculateMonto(moneda, importe, tipcam, detrac.vreal))
    this.sender.impdetrac = monto
  }

  calculateMonto = (moneda: string, importe: number, tcambio: number, vreal: number) => {
    return moneda == 'PEN' ? (importe * (vreal / 100)) : (importe * (vreal / 100) * tcambio)
  }

  getDetraccion(tfactor: number | string) {
    const factorStrg = tfactor?.toString();
    if (this.detracCache.has(factorStrg)) {
      return this.detracCache.get(factorStrg);
    }
    const detrac = this.lstTasa().find(d => d.codfac === factorStrg);
    if (detrac) this.detracCache.set(factorStrg, detrac);
    return detrac;
  }

  save() {
    this.sender.impdetrac = cleanNumber(this.sender.impdetrac)
    this.sender.tdetrac = +this.sender.tdetrac
    this.modalService.close(this.sender)
  }

}
