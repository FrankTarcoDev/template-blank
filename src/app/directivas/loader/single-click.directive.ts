import { Directive, HostListener, input, signal } from '@angular/core';
import { finalize, Observable } from 'rxjs';

@Directive({
  selector: '[appSingleClick]',
  exportAs: 'singleClick'
})
export class SingleClickDirective {

  readonly processing = signal<boolean>(false)

  appSingleClick = input<() => Observable<any>>()

  @HostListener('click')
  onClick() {
    if (this.processing()) return;
    const obs = this.appSingleClick?.();
    if (!obs()) return;
    this.processing.set(true);
    obs().pipe(
      finalize(() => this.processing.set(false))
    ).subscribe();

  }

}
