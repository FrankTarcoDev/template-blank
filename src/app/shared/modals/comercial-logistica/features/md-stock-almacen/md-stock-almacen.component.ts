import { Component, output, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MdGenericoComponent } from 'ng-components-tsi';
import { sumarValores } from 'shared-tsi';

@Component({
    selector: 'app-md-stock-almacen',
    imports: [MdGenericoComponent, DecimalPipe],
    template: `
    <app-md-generico title="Stock por almacén" type="5" (continuar)="emitirCerrar.emit()">
        <ng-template #body>
            <h4 class="fw-bold text-dark fs-7">Artículo: {{desart()}}</h4>
            <div class="table-responsive mh-60">
                <table class="table table-striped normal-table table-hover">
                    <thead>
                        <tr>
                            <th class="text-start">ID</th>
                            <th class="text-start">Almacén</th>
                            <th class="text-start">Físico</th>
                            <th class="text-start">Comprometido</th>
                            <th class="text-start">Disponible</th>
                            <th class="text-start">Por recibir orden de compra</th>
                            <th class="text-start">Por recibir importación</th>

                        </tr>
                    </thead>
                    <tbody>
                        @for (stock of stockList(); track $index) {
                        <tr>
                            <td class="text-center">{{stock.codalm}}</td>
                            <td class="text-start">{{stock.almacen}}</td>
                            <td class="text-end">{{stock.stockFisico | number:'1.2-2'}}</td>
                            <td class="text-end">{{stock.stockComprometido | number:'1.2-2'}}</td>
                            <td class="text-end">{{ stock.stockDisponible | number:'1.2-2' }}</td>
                            <td class="text-end">{{ stock.stockPorRecibir | number:'1.2-2' }}</td>
                            <td class="text-end">{{ stock.stockImportacion | number:'1.2-2' }}</td>
                        </tr>
                        }
                        <tr>
                            <td class="text-end" colspan="2"><b>Total inventarios</b></td>
                            <td class="text-end">
                                <b>{{ sumarValoresArray(stockList(),'stockFisico') | number:'1.2-2'}}</b>
                            </td>
                            <td class="text-end">
                                <b>{{ sumarValoresArray(stockList(),'stockComprometido') | number:'.2-2'}}</b>
                            </td>
                            <td class="text-end">
                                <b>{{ sumarValoresArray(stockList(),'stockDisponible') | number:'.2-2' }}</b>
                            </td>
                            <td class="text-end">
                                <b>{{ sumarValoresArray(stockList(),'stockPorRecibir') | number:'.2-2' }}</b>
                            </td>
                            <td class="text-end">
                                <b>{{ sumarValoresArray(stockList(),'stockImportacion') | number:'.2-2' }}</b>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </ng-template>
    </app-md-generico>
  `,
    styleUrl: './md-stock-almacen.component.scss',
})
export class MdStockAlmacenComponent {

    emitirCerrar = output<void>()
    desart = signal<string>('')
    stockList = signal<any[]>([])

    sumarValoresArray(data: any[], item: string): number {
        return sumarValores(data, item)
    }
}
