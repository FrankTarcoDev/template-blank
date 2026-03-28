import { Injectable, OnInit, signal } from '@angular/core';

interface UserData {
  ruc?:string;
  empresa?:string;
  isActive?:boolean;
}

@Injectable({
  providedIn: 'root'
})
export class GestionUsuarioService {

  private keyRuc = 'rucUser';

  state = signal({
    userData: new Map<string,UserData>()
  })

  constructor(){
    this.getList()
  }  


  getFormatData(){
    return Array.from(this.state().userData.values())
  }

  getList(){
    const rucList:UserData[] = this.getRuc()
    
    rucList.forEach(user => {
      this.state().userData.set(user.ruc!,user)
    })
    this.state.set({userData: this.state().userData})
  }

  agregarRuc(data:UserData){
    let rucList:UserData[] = this.getRuc()
    rucList = [...rucList,data]
    this.setRuc(rucList)
    
    this.state.update(ruc => {
      ruc.userData.set(data.ruc!, data)
      return { userData: ruc.userData }
    })

  }

  deleteRuc(rucId:string){

    let rucList:UserData[] = this.getRuc()
    rucList = rucList.filter(ruc => ruc.ruc != rucId)
    this.setRuc(rucList)

    this.state.update(ruc => {
      ruc.userData.delete(rucId)
      return { userData: ruc.userData }
    })
  }

  setRuc(data:any[]){
    localStorage.setItem(this.keyRuc, JSON.stringify(data));
  }
  
  getRuc():UserData[]{
    return JSON.parse(localStorage.getItem(this.keyRuc)!) ?? [];
  }

  checkRuc(data:UserData){
    const currentList = this.getRuc().map(ruc => ({...ruc,isActive:ruc.ruc == data.ruc}))
    this.setRuc(currentList)

    this.getList();
  }

  getRucSelected(){
    const listaActual = this.getRuc();
    return listaActual.find(item => item.isActive)
  }
}
