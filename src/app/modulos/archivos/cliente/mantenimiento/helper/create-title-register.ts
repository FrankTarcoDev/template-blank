import { Cliente } from "../models/cliente.model"

export function buildClienteTitle(update: boolean, register: boolean, sender: Cliente): string {

    const codcli = sender?.codcli ?? ''
    const razonc = sender?.razonc ?? ''

    if (update) return `Modificar cliente "${codcli}-${razonc}"`
    if (register) return 'Nuevo cliente'
    
    const suffix = codcli && razonc ? ` "${codcli} - ${razonc}"` : codcli ? ` "${codcli}"` : ''
    return `Consulta de cliente${suffix}`
}