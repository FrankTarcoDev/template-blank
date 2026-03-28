import { WritableSignal } from "@angular/core"

export function checkItemTable (list: WritableSignal<Map<number, boolean>>, item: number, checked: boolean) {
    list.update(current => {
      const next = new Map(current)
      next.set(item, checked)
      return next
    })
  }