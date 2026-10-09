import { Component, inject, input, signal, computed } from '@angular/core';
import { ActeurService } from '../acteur.service';
import { Acteur } from '../acteur.model';
import { Film } from '../film.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-acteur-detail',
  imports: [RouterLink],
  templateUrl: './acteur-detail.html',
  styleUrl: './acteur-detail.css'
})
export class ActeurDetail {
  private acteurService = inject(ActeurService);

  id = input.required<string>();
  acteur = signal<Acteur | null>(null);
  films = signal<Film[]>([]);
  erreur = signal('');

  acteurId = computed(() => Number(this.id()));

  ngOnInit() {
    this.acteurService.getById(this.acteurId()).subscribe({
      next: (data) => this.acteur.set(data),
      error: () => this.erreur.set('Acteur introuvable')
    });

    this.acteurService.getFilms(this.acteurId()).subscribe({
      next: (data) => this.films.set(data),
      error: () => {}
    });
  }
}