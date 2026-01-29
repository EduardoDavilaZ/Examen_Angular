import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Vecino } from 'src/app/models/vecino';
import { VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-junta',
  templateUrl: './junta.component.html',
  styleUrls: ['./junta.component.css']
})
export class JuntaComponent {
  id: number = 1;
  fecha_junta: string = Date();
  vecino_moroso?: Vecino = {id: 5, nombre: 'Jimmy' , piso: '3ºa', deuda: 90};
}
