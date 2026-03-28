import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ComunicationComponentsService {

  showInfo = signal<boolean>(false);
  
  toggle () {
    this.showInfo.update( current => !current );
  }
  
  reboot() {
    this.showInfo.set(false);
  }
}
