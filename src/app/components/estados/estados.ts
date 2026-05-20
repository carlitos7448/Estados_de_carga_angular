import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-estados',
  imports: [CommonModule],
  templateUrl: './estados.html',
  styleUrl: './estados.scss'
})
export class Estados {

  estado = 'pendiente';

  datos:string[] = [];

  cargar(){

    this.estado = 'cargando';

    setTimeout(() => {

      this.datos = [
        'Mouse',
        'Teclado',
        'Monitor',
        'Laptop'
      ];

      this.estado = 'exito';

    }, 2000);

  }

  borrar(){

    this.datos = [];

    this.estado = 'pendiente';

  }

}
