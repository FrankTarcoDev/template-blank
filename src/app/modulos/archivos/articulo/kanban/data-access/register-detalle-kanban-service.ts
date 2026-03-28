import { Injectable, inject, WritableSignal } from '@angular/core'
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service'
import { mockItems } from '../utils/mock-data'
import { reiniciarIndices } from '@shared/modulos/comercial-logistica/utils/funciones'
import { DecimalPipe } from '@angular/common'

@Injectable({
    providedIn: 'root'
})

export class RegisterDetalleKanbanService {

    private articuloService = inject(ArticuloService)

    private readonly decimalPipe = inject(DecimalPipe)

    handleArticuloKanban(tipinv: number, codart: string) {
        return this.articuloService.findArticuloByCodigo(tipinv, codart);
    }

    addDetalleKanban(detalle: WritableSignal<any[]>, item: any) {
        detalle.update(oldData => {
            let newData = [...oldData]
            newData = [...newData, item]
            const last = newData[newData.length - 1]
            if (last?.codart) newData.push({ ...mockItems })
            reiniciarIndices(newData)
            return newData
        })
    }

    buildInitialDetails(detalle: WritableSignal<any[]>, data: any[]) {
        let newArray = data.map(item => ({ ...item, cantidmax: this.formatearDecimal(item.cantidmax), cantidmin: this.formatearDecimal(item.cantidmin), swacti: item.swacti === 'S' }))
        newArray = [...newArray, { ...mockItems }]
        reiniciarIndices(newArray)
        detalle.set(newArray)
    }

    formatearDecimal(valor: number): string {
        return this.decimalPipe.transform(valor, '1.2-2') || '0.00'
    }
}