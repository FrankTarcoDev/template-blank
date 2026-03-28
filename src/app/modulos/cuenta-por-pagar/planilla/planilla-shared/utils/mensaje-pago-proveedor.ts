export function mostrarMensajeErrorEspecifico(tipoArchivo: string, data: any, codban: number): string {
    return `
      <div style="font-size: 1.2rem; color:black">
        No se pudo generar el archivo <b>${tipoArchivo}</b> de la planilla de pago: <br> 
        <b>${data.libro}-${data.periodo}-${formatMes(data.mes)}-${data.secuencia}</b><br> 
        Banco: <b>${bancosList[codban]}</b>
      </div>`;
}

export function mostrarMensajeErrorGeneral(data: any, codban: number) {
    return `
      <div style="font-size: 1.2rem; color:black">En la planilla de pago <br> 
      <b>${data.libro}-${data.periodo}-${formatMes(data.mes)}-${data.secuencia}</b> 
      <br> No existen proveedores configurados para hacer el pago masivo segun el 
      <br> Banco <b>${bancosList[codban]}</b> <div>`
}

export const bancosList = {
    2: 'BCP',
    3: 'INTERBANK',
    11: 'BBVA'
}

export const formatMes = (mes:number) => {
  return mes == null ? '' : mes.toString().padStart(2,'0')
}