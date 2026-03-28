import { animate, AnimationBuilder, AnimationPlayer, style } from '@angular/animations';
import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[fade]'
})

export class FadeDirective {

  private elementRef = inject(ElementRef)
  private builder = inject(AnimationBuilder)
  private player: AnimationPlayer

  fadeIn = input<boolean>(true)

  playAnimation(fadeIn: boolean) {
    const animation = fadeIn
      ? [
        style({ opacity: 0, transform: 'translateY(-5px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]
      : [
        style({ opacity: 1, transform: 'translateY(0)' }),
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-5px)' }))
      ]

    const factory = this.builder.build(animation)
    this.player = factory.create(this.elementRef.nativeElement)
    this.player.play()
  }

  ngOnInit(): void {
    this.playAnimation(this.fadeIn())
  }

  ngOnDestroy(): void {
    if (this.player) {
      this.playAnimation(false)
    }
  }
}
