import { inject, Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { Client, IMessage, StompSubscription } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { SesionService } from 'core-tsi';
import { validaArray } from 'shared-tsi';
import { urlNotifications } from '@shared/utils/general/url';
import { NotificacionStoreService } from 'notifications/data-access/notificacion-store';
import { NotificacionSocketIO } from 'notifications/models/notificacion-socketio.model';
import { ToastService } from 'ng-components-tsi';

const baseUrl = `${urlNotifications}/ws`

export interface NotificationTopic {
  prefix: string;
  tipnot?: number;
  titulo?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificacionWebSocketService {

  private sesion = inject(SesionService)
  private store = inject(NotificacionStoreService)
  private toast = inject(ToastService)

  private stompClient: Client | null = null;
  public isConnected = signal<boolean>(false);

  private _sesion: any | null = null;
  private topics: NotificationTopic[] = [];

  initSockect() {
    this.disconnect();
    this._sesion = this.sesion.getSession();
    this.topics = this._sesion?.subscribeNotifications || [];
    if (this._sesion && this._sesion.subscribeNotifications) {
      this.connect();
    }
  }

  connect(): void {
    if (!this._sesion) return;
    if (!validaArray(this.topics)) return
    if (this.stompClient) return
    if (this.stompClient?.connected) return;

    this.stompClient = new Client({
      webSocketFactory: () => new SockJS(baseUrl, null, { transports: ['websocket', 'xhr-streaming', 'xhr-polling'] }),
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      debug: (msg) => {
        if (msg.includes('ERROR')) console.error(msg);
      },
      onConnect: () => {
        console.warn('[WebSocket] Conectado al servidor');
        this.isConnected.set(true);
        this.registerSubscriptions(this.topics);
      },
      onDisconnect: () => this.isConnected.set(false),
      onStompError: (frame) => console.error('STOMP Error:', frame.headers['message']),
    });

    this.stompClient.activate();
  }

  private registerSubscriptions(topics: NotificationTopic[]): void {
    this.subscribeToTopic('/topic/notificaciones');
    topics.forEach(topic => this.subscribeToTopic(topic.prefix));
  }

  subscribeToTopic(topic: string): void {
    if (!this.stompClient?.connected) {
      console.warn(`[WS] No se pudo suscribir a ${topic}: Sin conexión.`);
      return;
    }

    this.stompClient.subscribe(topic, (message: IMessage) => {
      const data: NotificacionSocketIO = JSON.parse(message.body);
      this.toast.webpush('Has recibido una notificación', data.titulo);
      this.store.add(data)
    });
  }

  disconnect(): void {
    if (!this.stompClient) return
    this.stompClient.deactivate();
    this.stompClient = null;
    this.isConnected.set(false);
  }

}
