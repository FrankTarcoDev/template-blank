import { computed, inject, Injectable, signal } from "@angular/core";
import { ClienteService } from "@archivos/cliente/mantenimiento/data-access/cliente.service";
import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { Cliente } from "@archivos/cliente/mantenimiento/models/cliente.model";
import { firstValueFrom } from "rxjs";
import { SesionService } from "core-tsi";
import { IReferenciaContable } from "../models/referencia-contable.store.interface";

@Injectable()
export class ReferenciaContableStore {

    private service = inject(ClienteService)
    private sesion = inject(SesionService)

    sender = signal<IReferenciaContable>({})

    clienteSignal = signal<any>(null)
    direcciones = computed(() => this.clienteSignal()?.direccionesenvio || [])
    
    transportistaList = this.sesion.getSession().transportistas || []
    vehiculoList = this.sesion.getSession().vehiculos || []

    private clienteCache = new Map<string, any>()

    onClienteRef = (cliente: Cliente) => this.clienteSignal.set(cliente)

    setAditionalData (codenv:number, refere:string) {
        this.sender.update(current => ({...current, codenv, refere}))
        this.changeSede()
    }

    setAllData(data:IReferenciaContable) {
        const { codenv, codtra, codveh, refere } = data
        const transportista = this.getTransportista(codtra)
        const vehiculo = this.getVehiculo(codveh)
        this.sender.update(current => ({...current, codenv, codtra, destra: transportista?.descri, codveh, desveh: vehiculo?.descri, refere, disabledTra: transportista, disabledVeh: vehiculo }))
        this.changeSede()
    }

    async setCliente(codclir: string, init:boolean = false) {
        if(!codclir) return
        
        if (this.clienteCache.has(codclir)) {
            this.clienteSignal.set(this.clienteCache.get(codclir))
            return
        }
        try{
            const cliente = await firstValueFrom(this.service.findClienteByCodigo(ARCHIVOS_TYPE.INTERLOCUTOR, codclir, true))
            this.clienteSignal.set(cliente) 
            this.clienteCache.set(codclir, cliente)
            if(init) this.completeCliente(cliente)
        }catch{
            this.clienteSignal.set(null)
        }
    }

    completeCliente(cliente:any) {
        this.sender.update(current => ({
            ...current, codclir: cliente.codcli, desclir: cliente.razonc, disabledClienteRef: true
        }))
    }

    disabledClienteRef(disabled: boolean) {
        if (!disabled) {
            this.clienteSignal.set(null)
            this.sender.update(current => ({
                ...current,
                codenv:null,
                direcc:''
            }))
        }
    }

    changeSede() {
        const direccion = this.direcciones().find((d: any) => d.codenv == this.sender().codenv)
        if(!direccion) return
        this.sender.update(current => ({
            ...current,
            direcc: direccion.direc1 || direccion.direc2
        })) 
    }

    setSede(codenv:number) {
        this.sender.update( current => ({...current, codenv }))
    }

    getTransportista = (codtra:number) => {
        if(!codtra) return null
        return this.transportistaList.find(t => t.codtra == codtra)
    }
    getVehiculo = (codveh:number) => {
        if(!codveh) return null
        return this.vehiculoList.find(v => v.codveh == codveh)
    }
    

}