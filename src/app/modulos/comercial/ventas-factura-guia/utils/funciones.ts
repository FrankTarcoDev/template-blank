export function asignarComprobanteOrigen(rest: any, tipdoc: number) {
  if (tipdoc === 103 && rest.comprobanteOrigen) {
    return {
      tipdoc: rest.comprobanteOrigen.tipdoc,
      series: rest.comprobanteOrigen.series,
      numdoc: rest.comprobanteOrigen.numdoc,
      femisi: rest.comprobanteOrigen.femisi,
      tipcam: Number(rest.comprobanteOrigen.tipcam),
      porigv: Number(rest.comprobanteOrigen.porigv),
      numintref: rest.comprobanteOrigen.numint
    };
  }
  return {
    tipdoc: rest.tipdoc,
    series: rest.serie,
    numdoc: rest.numero,
    femisi: rest.femisi,
    tipcam: Number(rest.tipcam),
    porigv: Number(rest.porigv),
    numintref: rest.numint
  };
}