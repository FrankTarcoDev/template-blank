import { animate, state, style, transition, trigger } from "@angular/animations";


export const fadeInOut = trigger('fadeInOut', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(-5px)' }),
    animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
  ]),
  transition(':leave', [
    animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-5px)' }))
  ])
])


export const dropdownAnimation = trigger('dropdownAnimation', [
  transition(':enter', [
    style({ height: '0', opacity: 0, transform: 'translateY(-10px)', overflow: 'hidden' }),
    animate(
      '200ms ease-out',
      style({ height: '*', opacity: 1, transform: 'translateY(0)' })
    )
  ]),
  transition(':leave', [
    animate(
      '200ms ease-in',
      style({ height: '0', opacity: 0, transform: 'translateY(-10px)' })
    )
  ])
])

export const dropdownAnimationV2 = trigger('dropdownAnimation', [
  state('cerrado', style({
    height: '0px',
    opacity: 0,
    transform: 'translateY(-10px)',
    overflow: 'hidden'
  })),
  state('abierto', style({
    height: '*',
    opacity: 1,
    transform: 'translateY(0)',
    overflow: 'hidden'
  })),
  transition('cerrado <=> abierto', animate('300ms ease'))
])

export const slidePanel = trigger('slidePanel', [
  state('closed', style({
    transform: 'translateX(100%)',
    opacity: 0,
    pointerEvents: 'none'
  })),
  state('open', style({
    transform: 'translateX(0)',
    opacity: 1,
    pointerEvents: 'auto'
  })),
  transition('closed <=> open', animate('300ms ease'))
]);