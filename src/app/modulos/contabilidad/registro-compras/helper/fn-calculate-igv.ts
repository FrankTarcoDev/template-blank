export const calcularIgvRegistroCompras = (valorTotal:number,igv:number) => {

    if(igv == 0) return 0
    const baseImponible = valorTotal / ( 1 + (igv / 100))
    return (valorTotal - baseImponible)

}

export const calcularIgvHonorarios = (valorTotal:number,igv:number) => {
    const calculo = valorTotal * igv / 100
    return calculo
}