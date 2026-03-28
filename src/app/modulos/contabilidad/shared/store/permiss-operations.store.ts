import { inject, Injectable, signal } from "@angular/core";
import { RecursosService } from "@shared/data-access/recursos.service";
import { ConsultaContabilidad } from "../models/consulta-contabilidad";

@Injectable()
export class PermissOperationsStore {

    private recursos = inject(RecursosService)

    readonly enableValidacion = signal<boolean>(false)
    readonly libro = signal<string>('')
    periodo = signal<number>(this.recursos.getPeriodoActual())
    readonly mes = signal<number>(this.recursos.getMesActual())

    setValidation (value: boolean) {
        this.enableValidacion.set(value)
    }

    setLibro (libro:string) {
        this.libro.set(libro)
    }

    setMes(mes:number) {
        this.mes.set(mes)
    }

    setContext({libro, periodo, mes}:ConsultaContabilidad){
        this.libro.set(libro ?? '')
        this.periodo.set(periodo ?? this.recursos.getPeriodoActual())
        this.mes.set(mes ?? this.recursos.getMesActual())
    }
}