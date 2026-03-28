import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { capitalize } from 'shared-tsi';
import { InputComponent, MdGenericoComponent, ToastService, AlertaComponent, DobleInputComponent, handleResource } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ArticuloService } from '../../data-access/articulo.service';

type KindPatron = 'Clase' | 'Autogenerado' | 'Texto' | 'Separador';

interface CampoPatron {
  _kind: KindPatron
  _codeClass: number
  _codeClassParent: number
  _hasCodeClassParent: boolean
  _codeClassCodigo: string
  _desCodeClassCodigo: string
  _codeClassCodigoParent: string
  _desCodeClassCodigoParent: string
  _separador: string
  _width: number
  _nomClase: string
  _nomClaseParent: string
}

@Component({
  selector: 'app-md-generar-codigo',
  imports: [MdGenericoComponent, AlertaComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent],
  templateUrl: './md-generar-codigo.component.html'
})

export class MdGenerarCodigoComponent {

  private articuloService = inject(ArticuloService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  tipinv = signal<number>(null)

  padding = 'pb-2'
  wlabel = 150

  rxInventario = handleResource(() => this.articuloService.findInventario(this.tipinv()))
  rxClases = handleResource(() => this.articuloService.findClassByInventary(this.tipinv()))

  inventariosList = signal<any[]>([])
  patronList = signal<CampoPatron[]>([])

  partes = signal<string[]>([])
  generateCode = computed(() => this.partes().join(''))

  acceptDisabled = computed(() => this.patronList().length == 0)

  constructor() {
    effect(() => {
      const inventario = this.rxInventario.value()
      const clases = this.rxClases.value()
      if (inventario && clases) {
        this.initPatron(inventario, clases)
      }
    })
  }

  initPatron(inventario: any, clases: any[]): void {
    if (!inventario?.patron) return
    const definiciones: any[] = JSON.parse(inventario.patron)
    const campos: CampoPatron[] = []
    const partes: string[] = []
    for (const [i, def] of definiciones.entries()) {
      const campo = this.create(def, clases)
      campos[i] = campo
      partes[i] = this.initialValue(def)
    }

    this.patronList.set(campos);
    this.partes.set(partes);
  }

  create(def: any, clases: any[]): CampoPatron {
    return {
      _kind: def.kind,
      _codeClass: def.codeClass,
      _codeClassParent: def.codeClassParent,
      _hasCodeClassParent: !!def.codeClassParent,
      _codeClassCodigo: '',
      _desCodeClassCodigo: '',
      _codeClassCodigoParent: '',
      _desCodeClassCodigoParent: '',
      _separador: def.separator,
      _width: +def.width,
      _nomClase: this.className(clases, def.codeClass),
      _nomClaseParent: this.className(clases, def.codeClassParent),
    }
  }

  initialValue(def: any): string {
    switch (def.kind as KindPatron) {
      case 'Clase': return '_'.repeat(+def.width)
      case 'Autogenerado': return '0'.repeat(+def.width)
      case 'Texto': return '_'.repeat(+def.width)
      case 'Separador': return def.separator
    }
  }

  className(clases: any[], codigo: number): string {
    const clase = clases.find(c => c.clase == codigo)
    return capitalize(clase?.desclase ?? clase?.descri ?? '')
  }

  onClaseCodigoChange(index: number, valor: string): void {
    const campos = this.patronList()
    const campo = campos[index]
    campo._codeClassCodigo = valor
    this.updateParte(index, valor ? valor.substring(0, campo._width) : '_'.repeat(campo._width))
    this.patronList.set([...campos])
  }

  onTextoChange(index: number, valor: string): void {
    const campos = this.patronList()
    const campo = campos[index]
    if (valor && valor.length > campo._width) {
      this.toast.warning('Advertencia', 'Número de caracteres incorrecto.')
      campo._codeClassCodigo = ''
      this.updateParte(index, '_'.repeat(campo._width))
      this.patronList.set([...campos])
      return
    }
    this.updateParte(index, valor || '_'.repeat(campo._width))
  }

  updateParte(index: number, valor: string): void {
    const partes = [...this.partes()]
    partes[index] = valor
    this.partes.set(partes)
  }

  auxDataClase(campo: CampoPatron) {
    return {
      tipinv: this.tipinv(),
      clase: campo._codeClass,
      descodigo: campo._codeClassCodigo ?? ''
    }
  }

  auxDataClasePadre(campo: CampoPatron) {
    return {
      tipinv: this.tipinv(),
      clase: campo._codeClassParent,
      descodigo: campo._codeClassCodigoParent ?? ''
    }
  }

  save(): void {
    if (this.generateCode().includes('_')) {
      this.toast.warning('Advertencia', 'Patrón incorrecto, complete todos los campos.')
      return
    }
    this.modalService.close(this.generateCode())
  }
}