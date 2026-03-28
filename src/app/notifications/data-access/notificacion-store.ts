import { Injectable, linkedSignal, signal } from '@angular/core';
import { NotificacionSocketIO } from 'notifications/models/notificacion-socketio.model';

@Injectable({
  providedIn: 'root'
})

export class NotificacionStoreService {

  readonly _notifications = signal<NotificacionSocketIO[]>([])

  readonly _contador = linkedSignal<number>(() => {
    const notis = this._notifications().filter(n => !n.visto)
    return notis.length
  })

  set(notifications: NotificacionSocketIO[]) {
    this._notifications.set(notifications)
  }

  add(item: NotificacionSocketIO) {
    this._notifications.update(noti => {
      let newList = [...noti]
      if (item.eliminarId) { newList = newList.filter(n => n.id != item.eliminarId) }
      if (item.eliminarNumint) { newList = newList.filter(n => n.numintref != item.eliminarNumint) }
      return [item, ...newList]
    })
  }

  remove(idNotificacion: number) {
    this._notifications.update(noti => noti.filter(n => n.id != idNotificacion))
  }

  markAsRead() {
    this._notifications.update(noti => noti.map(n => ({ ...n, visto: true })))
  }
}