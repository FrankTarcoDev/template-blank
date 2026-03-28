import { OperacionesBancarias, UpdateOperacionesBancarias } from "../models/operaciones-bancarias.model";

export function mapBankOperationsNoConciliadosToUpdate(operations: OperacionesBancarias[], checkItems: Map<number, boolean>): UpdateOperacionesBancarias[] {

    return operations.filter(op => checkItems.has(op.numite)).map(o => ({
        b_concepto:o.b_concepto,
        b_cuenta:o.b_cuenta,
        b_dh:o.b_dh,
        b_fecha:o.b_fecha,
        b_mes:o.b_mes,
        b_numite:o.b_numite,
        b_periodo:o.b_periodo,
        m_libro:'0',
        b_numero:o.b_numero,
        swchkconcilia: o.swchkconcilia,
        swchkautomatica:checkItems.get(o.numite) ? 'S' : 'N'
    }))

}