export function generarColumnas(
    baseColumns: any[],
    stockName: string,
    factorDescuento: number = 0,
    precioFieldName: string = 'precio',
    isDetalle: boolean = false
): any[] {
    let columns = baseColumns.map(col => {
        if (col.fieldname == 'stock') {
            return { ...col, caption: stockName }
        }
        return col
    })
    if (factorDescuento > 0) {
        const descuentos: any[] = Array.from({ length: factorDescuento }, (_, i) => ({
            caption: `Desc.${i + 1}`,
            fieldname: isDetalle ? `descu${i + 1}` : `desc0${i + 1}`,
            tipo: 'decimal'
        }))
        const idx = columns.findIndex(h => h.fieldname == precioFieldName) + 1
        columns.splice(idx, 0, ...descuentos)
    }
    return columns
}