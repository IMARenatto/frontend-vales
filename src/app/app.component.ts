import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ValesService } from './services/vales.service';
import { Vale } from './models/vale.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit {
  valesService = inject(ValesService);
  vales: Vale[] = [];

  isLoggedIn = false;
  passwordInput = '';
  loginError = false;

  ngOnInit() {
    // this.cargarVales();
  }

  intentarLogin() {
    this.valesService.login(this.passwordInput).subscribe({
      next: (res) => {
        this.isLoggedIn = true;
        this.cargarVales(); // Solo cargamos datos si hay login exitoso
      },
      error: () => {
        this.loginError = true;
        this.passwordInput = ''; // Limpiar campo
      }
    });
  }

  cargarVales() {
    this.valesService.getVales().subscribe(data => {
      this.vales = data;
    });
  }

  solicitarCanje(vale: Vale) {
    Swal.fire({
      title: '¿Estás segura?',
      text: `¿Quieres gastar tu vale de "${vale.titulo}"?`,
      imageUrl: vale.imagen, // ¡Usamos la imagen del vale en la alerta!
      imageWidth: 400,
      imageHeight: 200,
      imageAlt: vale.titulo,
      showCancelButton: true,
      confirmButtonColor: '#db2777', // El mismo rosa de tu tema
      cancelButtonColor: '#9ca3af',
      confirmButtonText: '¡Sí, lo quiero! 😍',
      cancelButtonText: 'Mmm, mejor luego 🤔',
      focusConfirm: false
    }).then((result) => {
      if (result.isConfirmed) {
        // Si dijo que sí, llamamos al backend
        this.valesService.canjearVale(vale.id).subscribe({
          next: () => {
            Swal.fire({
              title: '¡Solicitud Enviada!',
              text: 'Prepárate, que se viene lo bueno ❤️',
              icon: 'success',
              confirmButtonColor: '#db2777'
            });
            this.cargarVales(); // Recargamos para actualizar la UI
          },
          error: () => {
            Swal.fire('Error', 'Hubo un problema de conexión', 'error');
          }
        });
      }
    });
  }
}