import { NgClass } from '@angular/common';
import { Component, computed, input, model } from '@angular/core';

@Component({
  selector: 'app-ui-steps',
  imports: [NgClass],
  templateUrl: './ui-steps.component.html',
  styleUrl: './ui-steps.component.scss'
})
export class UiStepsComponent {

  list = input<any[]>([])
  selected = model<any>('S')
  keyCodigo = input<string>('codigo')
  keyDescri = input<string>('descri')
  orientation = input<'horizontal' | 'vertical'>('horizontal')

  visibleList = computed(() => {
    const list = this.list()
    const selected = this.selected()
    const keyCodigo = this.keyCodigo()

    const usados = new Set<number>()
    const result: any[] = []

    for (const item of list) {
      const g = item.group

      if (g == null) {
        result.push(item)
        continue
      }

      if (usados.has(g)) continue
      const itemsGrupo = this.list().filter(i => i.group === g)
      const elegido =
        itemsGrupo.find(i => i[keyCodigo] === selected) ?? itemsGrupo[0]

      result.push(elegido)
      usados.add(g)
    }

    return result
  })

  len = computed(() => this.visibleList().length);
  index = computed(() => this.visibleList().findIndex(it => it[this.keyCodigo()] == this.selected()))

  isFirstOfGroup(item: any): boolean {
    if (item.group == null) return true
    const key = this.keyCodigo()
    const groupItems = this.list().filter(i => i.group === item.group)
    return groupItems[0][key] === item[key]
  }

}
