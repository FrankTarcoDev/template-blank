import { Cliente } from "@archivos/cliente/mantenimiento/models/cliente.model";

export function mapClienteToImportSunat(data: any, usecase: number): Cliente { // 1 RUC // 2 DNI
    const ruc = String(data.ruc);
    const digito1 = Number(ruc[0]);

    const sender: Cliente = {
        dident: ruc,
        codcli: ruc,
        direc1: data.direc?.substring(0, 95),
        razonc: data.razonc?.substring(0, 75),
        codtpe: digito1 == 1 ? 1 : digito1 == 2 ? 2 : undefined
    };

    if (usecase == 2) {
        Object.assign(sender, {
            tident: '01'
        });
    } else {
        Object.assign(sender, {
            tident: '06',
            ubigeo: data.ubigeo
        });
    }

    return {
        ...sender,
        codpag: sender.codpag,
        codtit: 99999,
        codtitcom: 99999,
        codven: sender.codven,
        direc2: sender.direc2,
        limiteCredito: 0,
        regret: sender.regret,
        tipopersona: sender.tipopersona,
        sexo: 'M'
    };
}