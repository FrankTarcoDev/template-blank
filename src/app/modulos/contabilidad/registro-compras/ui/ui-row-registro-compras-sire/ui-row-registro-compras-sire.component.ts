import { Component, computed, contentChild, inject, input, model, signal, TemplateRef } from '@angular/core';
import { RegistroComprasResponse } from '@contabilidad/registro-compras/models/registro-compras-response';
import { ContabilidadStore } from '@contabilidad/shared/store/contabilidad.store';
import { TableData } from 'ng-components-tsi';
import { MdRegistroComprasSireFacade } from '@contabilidad/registro-compras/features/md-registro-compras-sire/facade/md-registro-compras-sire.facade';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { AnimatedCheckboxDirective } from '@directive/estilos/animated-checkbox.directive';

@Component({
  selector: 'app-ui-row-registro-compras-sire',
  imports: [NgClass, NgTemplateOutlet, AnimatedCheckboxDirective],
  templateUrl: './ui-row-registro-compras-sire.component.html',
  styleUrl: './ui-row-registro-compras-sire.component.scss',
  providers: [ContabilidadStore, MdRegistroComprasSireFacade]
})
export class UiRowRegistroComprasSireComponent {

  altoContainer = input<number>()
  withCheckbox = input<boolean>(true)
  colorHeader = input<'normal' | 'light'>('normal')
  rows = input<any[]>([])
  columns = input<any[]>([])
  selectedRow = signal<string>(null)
  options = contentChild<TemplateRef<any>>('options')
  withHeight = input<boolean>(false)

  row = input<RegistroComprasResponse>({})
  column = input<TableData>({} as TableData)

  deleteItems = model<string[]>([])

  selectRow = (id: string) => this.selectedRow.set(id)
 
  rowClassFn = input<(row: any) => string | string[] | Record<string, boolean>>(null);
  rowDisabledFn = input<((row: any) => boolean) | null>(null);
  
  isCheckboxDisabled(row: any): boolean {
    return this.rowDisabledFn?.()?.(row) ?? false
  }

  toogleItem(id: string, event: Event) {

    const row = this.rows().find(r => r.idListTsi == id)
    if (!row || this.isCheckboxDisabled(row)) {
      return
    }

    const input = event.target as HTMLInputElement
    if (input.checked) {
      this.deleteItems.update(de => [...(de || []), id])
      return
    }

    this.deleteItems.update(de => (de || []).filter(d => d != id))
  }

  allCheck(event: Event) {
    const input = event.target as HTMLInputElement
    if (input.checked) {
      const total = this.rows()
      .filter(r => !this.isCheckboxDisabled(r))
      .map(r => r.idListTsi)
      this.deleteItems.set(total)
    } else {
      this.deleteItems.set([])
    }
  }

  validaAllCheck() {
    const selectable = this.rows().filter(r => !this.isCheckboxDisabled(r))
    return selectable.length > 0 && selectable.every(r => this.deleteItems().includes(r.idListTsi))
  }

  isItemSelected(index: string): boolean {
    return this.deleteItems().includes(index)
  }

  getRowClass(row: any): { [key: string]: boolean } {
    return {
      'text-error': row.situac == 'J',
      'text-alerta': row.situac == 'L'
    }
  }
  getPosition(col:TableData):string {
    if(col.position) return `text-${col.position}`
    if(['decimal', 'number'].includes(col.tipo)) return `text-end`
    if(['fecha', 'date'].includes(col.tipo)) return `text-center`
    return 'text-start'
  }
}
