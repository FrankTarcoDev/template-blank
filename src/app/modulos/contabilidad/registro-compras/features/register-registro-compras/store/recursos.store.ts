import { computed, inject, Injectable } from "@angular/core";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";
import { CuentasPorLibros } from "@contabilidad/configuracion/cuentas-x-libro/models/cuentas-por-libros";
import { TProyectos } from "@contabilidad/configuracion/proyectos/models/TProyectos.model";
import { TDocumento } from "@contabilidad/configuracion/tipo-documento/models/tdocumento";
import { RegistroComprasService } from "@contabilidad/registro-compras/data-access/registro-compras.service";
import { REGIMENLIST } from "@contabilidad/registro-compras/utils/constantes";
import { handleResource } from "ng-components-tsi";
import { dhList } from "shared-tsi";

@Injectable()
export class RecursosStore {

    private service = inject(RegistroComprasService)

    rxRecursos = handleResource(() => this.service.findAllResources())

    // BANDERA COMPUTADA PARA SABER CUANDO SE CARGARON LOS RECURSOS
    recursosFinalize = computed(() => !!this.rxRecursos.value())

    lstLibros = computed(() => this.rxRecursos.value()?.libros ?? [])
    lstCuentasGasto = computed(() => this.rxRecursos.value()?.cuentaGastoCompras ?? [])
    lstIdentidades = computed(() => this.rxRecursos.value()?.identidades ?? [])
    lstMotivos = computed(() => this.rxRecursos.value()?.mDestinos ?? [])
    lstMonedas = computed(() => this.rxRecursos.value()?.monedas ?? [])
    lstProyectos = computed(() => this.rxRecursos.value()?.proyectos ?? [])
    lstSucursales = computed(() => this.rxRecursos.value()?.sucursales ?? [])
    lstDocumentos = computed(() => this.rxRecursos.value()?.tDocumes ?? [])
    lstCentroCosto = computed(() => this.rxRecursos.value()?.tcCostos ?? [])
    lstVehiculos = computed(() => this.rxRecursos.value()?.vehiculos ?? [])
    lstBys = computed(() => this.rxRecursos.value()?.bys ?? [])

    lstDH = dhList
    lstRegimen = REGIMENLIST
    
    
    private _documentosCache = new Map<string, TDocumento>();

    getDocumento(codigo: string): TDocumento | undefined {
        if (this._documentosCache.has(codigo)) {
            return this._documentosCache.get(codigo);
        }
        const doc = this.lstDocumentos().find(d => d.codigo === codigo);
        if (doc) this._documentosCache.set(codigo, doc);
        return doc;
    }

    private _ctagastoCache = new Map<string, CuentasPorLibros>();

    getCtagasto(cuenta: string): CuentasPorLibros | undefined {
        if (this._ctagastoCache.has(cuenta)) {
            return this._ctagastoCache.get(cuenta);
        }
        const doc = this.lstCuentasGasto().find(d => d.cuenta == cuenta);
        if (doc) this._ctagastoCache.set(cuenta, doc);
        return doc;
    }

    private _ccostoCache = new Map<string, CentroCostoResponse>();

    getCcosto(ccosto: string): CentroCostoResponse | undefined {
        if (this._ccostoCache.has(ccosto)) {
            return this._ccostoCache.get(ccosto);
        }
        const cco = this.lstCentroCosto().find(d => d.codigo == ccosto);
        if (cco) this._ccostoCache.set(ccosto, cco);
        return cco;
    }

    private _proyectoCache = new Map<string, TProyectos>();

    getProyecto(proyec: string): TProyectos | undefined {
        if (this._proyectoCache.has(proyec)) {
            return this._proyectoCache.get(proyec);
        }
        const proyecto = this.lstProyectos().find(d => d.codigo == proyec);
        if (proyecto) this._proyectoCache.set(proyec, proyecto);
        return proyecto;
    }


    getMoneda = (moneda: string): any | undefined => this.lstMonedas().find(d => d.codmon == moneda)
    

    reloadResources() {
        this.rxRecursos.reload();
        this._documentosCache.clear();
    }

}