export class DocumentoPendiente {
    id_cia: any
    codcli: string
    razonc: string
    numint: number
    tipdoc: number
    serie: string
    numero: number
    abrevi: string
    desdoc: string
    docume: string
    refere01: any
    refere02: any
    femisi: string
    fvenci: string
    frecep: string
    fcance: any
    mora: number
    tipmon: string
    simbolo: string
    tpercepcion: number
    tdocumento: number
    debe: number
    haber: number
    saldo: number
    saldopercep: number
    codban: number
    desban: any
    numbco: any
    operac: number
    desoperac: string
    protes: any
    codubi: number
    desubi: string
    tipcam: number
    signo: number
    fonocli: string
    limcre2: number
    aval001: any
    aval002: any
    desmot: string
    tercero: any
    codterc: any
    razoncterc: any
    concep: any
    numero_dcorcom: any
    presen: string
    obscta: any
    swafeccion: number
    impdetrac: number
    tasdetrac: number
    opedetrac: string
    bysdetrac: string
}

export class ResumenDocumento {
    desdoc: string
    tipdoc: string
    tipmon: string
    solven: number
    dolven: number
    eurven: number
    solxven: number
    dolxven: number
    eurxven: number
    totsol: number
    totdol: number
    toteur: number
}

export class DocumentosPendientesTSI {
    id_cia: any
    lista: DocumentoPendiente[]
    resumen: ResumenDocumento[]
    resumen2: any
}