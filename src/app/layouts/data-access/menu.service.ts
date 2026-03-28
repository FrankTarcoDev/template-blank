import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private _openMenus = signal<Map<number, string>>(new Map())
  
  openMenus = this._openMenus.asReadonly()

  setOpenMenu(level: number, id: string | null) {
    const currentMap = new Map(this._openMenus())
    if (id == null) {
      currentMap.delete(level)
    } else {
      currentMap.set(level, id)
    }
    this._openMenus.set(currentMap)
  }
}
