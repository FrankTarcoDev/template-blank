import { Movimientos, UpdateMovimientos } from "../models/movimientos.model";

export function mapMovimientosToUpdate(movimientos: Movimientos[], checkItems: Map<number, boolean>): UpdateMovimientos[] {

    return movimientos.filter(mov => checkItems.has(mov.numite)).map(m => ({
        libro: m.libro,
        periodo: m.periodo,
        mes: m.mes,
        asiento: m.asiento,
        item: m.item,
        sitem: 0,
        swchkconcilia: checkItems.get(m.numite) ? 'S' : 'N'
    }))

}