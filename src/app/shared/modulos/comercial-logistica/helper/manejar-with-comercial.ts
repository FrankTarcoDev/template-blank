import { WritableSignal } from "@angular/core";

export function manejarWithComercialLogistica(event: UIEvent, wlabel1: number, responsive: WritableSignal<boolean>, wlabel: WritableSignal<number>) {
    const width = (event.target as Window).innerWidth
    responsive.set(width >= 992)

    if (width <= 767) {
        wlabel.set(wlabel1)
        return
    }
    wlabel.set(120)
}