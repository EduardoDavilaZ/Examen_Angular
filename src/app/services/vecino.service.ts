import { Injectable } from '@angular/core';
import { Vecino } from '../models/vecino';

@Injectable({
  providedIn: 'root'
})
export class VecinoService {

  private vecinosList: Vecino[] = [
    {id: 1, nombre: 'Kiko' , piso: '1ºa', deuda: 40},
    {id: 2, nombre: 'Fernando José' , piso: '1ºb', deuda: 20},
    {id: 3, nombre: 'Rafa' , piso: '2ºa', deuda: 30},
    {id: 4, nombre: 'JuanCarlos' , piso: '2ºb', deuda: 50},
    {id: 5, nombre: 'Jimmy' , piso: '3ºa', deuda: 90},
  ]

  constructor() { }

  anadirVecino(vecino: Vecino){
    vecino.id = this.vecinosList.length + 1;
    this.vecinosList.push(vecino);
  }

  obtenerVecinos(){
    return this.vecinosList;
  }

  actualizarVecino(vecino: Vecino){
    this.vecinosList.find(v => {
      if (v.id == vecino.id){
        v.nombre = vecino.nombre;
        v.piso = vecino.piso;
        v.deuda = vecino.deuda;
      }
    })
  }

  buscarVecino(id: number): Vecino | undefined{
    return this.vecinosList.find(v => v.id == id);
  }

  eliminarVecino(id: number){
    this.vecinosList = this.vecinosList.filter(v => v.id !== id);
  }
}
