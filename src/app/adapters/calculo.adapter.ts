export const calcularIgv = (valorTotal:number,igv:number) => {

    if(igv == 0) return 0
    const baseImponible = valorTotal / ( 1 + (igv / 100))
    return (valorTotal - baseImponible).toFixed(2)

}