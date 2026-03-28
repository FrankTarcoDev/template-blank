export function mapDocVariosToOperaciones(planilla: any, detalle: any [], coduser: string){
     const {libro, periodo, mes, asiento} = planilla
    return detalle.map((det, index) => {
      return {
        libro,
        periodo,
        mes,
        secuencia: asiento,
        item: index + 1,
        concep: `REF-${det.series}-${det.numdoc}`,
        coduni: det.coduni,
        disabledUnidad: !!det.coduni,
        codflu: det.codflu,
        disabledFlujo: !!det.codflu,
        tipdep: det.tipcan,
        cuenta: det.cuenta,
        importe: det.importe,
        tipmon: det.tipmon,
        impor01: det.impor01,
        impor02: det.impor02,
        tcamb01: det.tcamb01,
        tcamb02: det.tcamb02,
        situac: 'A',
        ucreac: coduser,
        uactua: '',
        fcreac: '',
        factua: '',
        desflu: det.desflu,
        desuni: det.desuni,
        dh: det.dh == 'D' ? 'H' : 'D',
        tipo: det.tipo,
        docu: det.docu,
        cajaori: 2,
        tdocum: det.tipdoc,
        fdocum: det.femisi,
        codigo: det.codcli,
        razon : det.razon
      }
    })
}