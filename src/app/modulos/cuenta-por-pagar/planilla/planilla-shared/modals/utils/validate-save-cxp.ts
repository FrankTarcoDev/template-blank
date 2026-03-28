  export function transformarDetalle(objeto: any, tippago: any): any {
    const aplicaRetencion = objeto.regret === 3 && objeto.swafeccion === 1;
    return {
        ...objeto,
        swchkretiene: aplicaRetencion ? "S" : "N",
        swchksepaga: aplicaRetencion ? "S" : "N",
        mediopago: tippago
    };
  }

  export function obtenerDeducibles(detalles: any[], agenteRetencion: boolean): number[] {
    return detalles.reduce((deducibles, detalle, index) => {
        if (
            agenteRetencion &&
            detalle.tasa != 0 &&
            detalle.tasa != null &&
            detalle.swafeccion == 1 &&
            detalle.importe == detalle.saldo
        ) {
            deducibles.push(index);
        }
        return deducibles;
    }, [] as number[]);
  }