import { Component, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicioService } from '../servicio.service';

@Component({
  selector: 'app-componente2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente2.component.html',
  styleUrl: './componente2.component.css'
})
export class Componente2Component implements OnInit {

  posts = computed(() => this.api.posts());

  constructor(private api: ServicioService) {}

  ngOnInit() {
    this.api.getPosts();
  }
}


