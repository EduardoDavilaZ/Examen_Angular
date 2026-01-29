import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Vecino } from 'src/app/models/vecino';
import { VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-vecino-list',
  templateUrl: './vecino-list.component.html',
  styleUrls: ['./vecino-list.component.css']
})
export class VecinoListComponent {
  vecinosList: any[] = [];
  vecinosForm!: FormGroup;
  modificar: boolean = false;
  mensaje: string = '';

  constructor(
    private servVecino: VecinoService,
    private fb: FormBuilder
  ){}

  ngOnInit(){
    this.vecinosList = this.servVecino.obtenerVecinos();
    this.vecinosForm = this.fb.group({
      id: [null],
      nombre: ['', Validators.required],
      piso: ['', [Validators.required, Validators.maxLength(3)]],
      deuda: [0, [Validators.required, Validators.min(0)]],
    })
  }

  onSubmit(){
    if (this.vecinosForm.valid){
      let v: Vecino = this.vecinosForm.value;
      if (!this.modificar){
        this.servVecino.anadirVecino(v);
      } else {
        this.servVecino.actualizarVecino(v);
        this.modificar = false;
      }
      this.vecinosForm.reset();
      this.mensaje = '';
      this.vecinosList = this.servVecino.obtenerVecinos();
    } else{
      this.mensaje = 'Corrige los campos.'
    }
  }

  cargarDatos(id: number){
    let v = this.servVecino.buscarVecino(id);
    this.vecinosForm.setValue({
      id: v?.id,
      nombre: v?.nombre,
      piso: v?.piso,
      deuda: v?.deuda
    })
    this.modificar = true;
  }

  eliminar(id: number){
    this.servVecino.eliminarVecino(id);
    this.vecinosList = this.servVecino.obtenerVecinos();
  }

  vecinoMasMoroso(): Vecino | null{
    return this.vecinosList.reduce((max, t) => t.deuda > max.deuda ? t : max, this.vecinosList[0] ?? null);
  }
}
