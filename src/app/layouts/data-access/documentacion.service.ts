import { Injectable, inject } from '@angular/core';
import { DetectorService } from './detector.service';
import { DOCUMENTACION_GLOBAL } from '@shared/utils/constantes-documentacion';

@Injectable({
    providedIn: 'root'
})

export class DocumentacionService {

    private readonly detectorService = inject(DetectorService)

    private readonly componentDocMap = new Map<string, () => Promise<any>>()

    constructor() {
        DOCUMENTACION_GLOBAL.forEach(([key, loader]) => {
            this.componentDocMap.set(key, loader)
        })
    }

    getDocumento(): (() => Promise<any>) | null {
        const componentName = this.detectorService.getComponente()()
        if (!componentName) return null;
        const loader = this.componentDocMap.get(componentName)
        return loader || null
    }
}