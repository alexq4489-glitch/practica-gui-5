import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './tareas.html',
  styleUrls: ['./tareas.css']
})
export class TareasComponent implements OnInit {
  nuevaTarea: string = '';
  tareas: string[] = [];

  ngOnInit() {
    const data = localStorage.getItem('tareas');
    if (data) {
      this.tareas = JSON.parse(data);
    }
  }

  guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(this.tareas));
  }

  agregarTarea() {
    if (this.nuevaTarea.trim() !== '') {
      this.tareas.push(this.nuevaTarea.trim());
      this.nuevaTarea = '';
      this.guardarTareas();
    }
  }

  completarTarea(index: number) {
    if (!this.tareas[index].startsWith('✅ ')) {
      this.tareas[index] = `✅ ${this.tareas[index]}`;
      this.guardarTareas();
    }
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
    this.guardarTareas();
  }
}
