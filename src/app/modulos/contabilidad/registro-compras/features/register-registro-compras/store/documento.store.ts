import { computed, inject, Injectable, signal } from "@angular/core";
import { TfactorService } from "@configuracion/tfactor/data-access/tfactor.service";
import { TDocumento } from "@contabilidad/configuracion/tipo-documento/models/tdocumento";
import { handleResource } from "ng-components-tsi";
import { getLabelImporteRegCompras, LOGICA_DOCUMENTO_ORIGEN, LOGICA_RETENCION, TDOCUMENTOS } from "../../../utils/constantes";

@Injectable()
export class DocumentoStore {

    private readonly tfactorService = inject(TfactorService)

    tfactor = signal<number>(null)
    tdocum = signal<string>(null)
    tDocumSignal = signal<TDocumento | null>(null)
    destdocum = computed(() => this.tDocumSignal()?.descri ?? '')
    completaCadena = computed(() => this.tDocumSignal()?.clase71Vstrg ?? '0')
    completaNumero = computed(() => this.tDocumSignal()?.clase71Ventero ?? 0)
    enabledDocori = computed(() => LOGICA_DOCUMENTO_ORIGEN.includes(this.tDocumSignal()?.codigo as TDOCUMENTOS))
    // enabledDocori = computed(() => this.tDocumSignal()?.rinfadi === 'S')
    enabledRetencion = computed(() => LOGICA_RETENCION.includes(this.tDocumSignal()?.codigo as TDOCUMENTOS))
    labelImporte = computed(() => getLabelImporteRegCompras(this.tDocumSignal()?.codigo as TDOCUMENTOS))
    rxIgv = handleResource(() => this.tfactorService.findAll(this.tfactor()), this.tfactor)
    lstIgv = computed(() => this.rxIgv.value() ?? [])

    getIgv = (factor: number): any | undefined => this.lstIgv().find(d => d.codfac == factor)

    loadFromTDocumento(td: TDocumento) {
        const { codigo, factor } = td
        this.tDocumSignal.set(td)
        this.tdocum.set(codigo)
        this.tfactor.set(factor)
    }

    blurNumero(numero: string): string {
        const currentCaracteres = numero.length
        if (!this.completaNumero()) return null
        if (currentCaracteres >= this.completaNumero()) return null
        return numero.padStart(this.completaNumero(), this.completaCadena())
    }

    setFactor(factor: number) {
        this.tfactor.set(factor)
    }

    setTdocum(td:TDocumento) {
        this.tDocumSignal.set(td)
    }
}