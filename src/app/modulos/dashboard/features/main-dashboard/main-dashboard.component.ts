import { Component, inject, signal } from '@angular/core';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { DashboardManualFacade } from '@dashboard/facade/dashboard-manual.facade';
import { ACCESOS_DASHBOARD, DashboardFacade } from '@dashboard/facade/dashboard.facade';
import { ViewMode } from '@dashboard/models/dashboard.model';
import { environment } from '@environment/environment';
import { ItemDashboardV2Component } from "@dashboard/ui/item-dashboard-v2/item-dashboard-v2.component";
import { ItemDashboardMultipleV2Component } from "@dashboard/ui/item-dashboard-multiple-v2/item-dashboard-multiple-v2.component";

@Component({
  selector: 'app-main-dashboard',
  imports: [ItemDashboardV2Component, ItemDashboardMultipleV2Component],
  templateUrl: './main-dashboard.component.html',
  styleUrl: './main-dashboard.component.scss',
  providers: [DashboardFacade, DashboardManualFacade],
  animations: [
    trigger('fabMenu', [
      transition(':enter', [
        query('.fab-mini-wrap', [
          style({ opacity: 0, transform: 'translateY(12px) scale(0.75)' }),
          stagger(55, [
            animate('220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
              style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
          ])
        ])
      ]),
      transition(':leave', [
        query('.fab-mini-wrap', [
          stagger(-40, [
            animate('150ms ease-in',
              style({ opacity: 0, transform: 'translateY(10px) scale(0.8)' }))
          ])
        ])
      ])
    ])
  ]
})

export default class MainDashboardComponent {

  readonly facade = inject(DashboardFacade)
  readonly facade_manual = inject(DashboardManualFacade)
  readonly usecase = ACCESOS_DASHBOARD

  isProd = environment.production
  viewMode = signal<ViewMode>('bars')
  fabOpen = signal(false)

  setView(mode: ViewMode) {
    this.viewMode.set(mode)
    this.fabOpen.set(false)
  }
}