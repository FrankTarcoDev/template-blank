import { Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, fromEvent, map, startWith, throttleTime } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [NgClass, RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})

export class SidebarComponent {

  private route = inject(ActivatedRoute)
  private router = inject(Router)

  showMenu = signal<boolean>(true)
  lista = input<any[]>([])
  titleMenu = input<string>('')
  expandedWidth = input<string>('320px')

  title = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      startWith(null),
      map(() => {
        let route = this.route
        while (route.firstChild) route = route.firstChild
        return route.snapshot?.data?.['title'] || ''
      })
    ),
    { initialValue: '' }
  )

  constructor() {
    if (typeof window != 'undefined') {
      fromEvent(window, 'resize')
        .pipe(throttleTime(200))
        .subscribe(() => this.showMenu.set(window.innerWidth > 1400))

      this.showMenu.set(window.innerWidth > 1400)
    }
  }

  toggleMenu() {
    this.showMenu.set(!this.showMenu())
  }

  onMiddleClick(event: MouseEvent, ruta: string) {
    if (event.button == 1 && ruta) {
      event.preventDefault()
      window.open(ruta, '_blank')
    }
  }

  onRightClick(event: MouseEvent, ruta: string) {
    if (ruta) {
      event.preventDefault()
      window.open(ruta, '_blank')
    }
  }
}
