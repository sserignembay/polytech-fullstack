import { Component, inject, input, signal, computed } from '@angular/core';
import { FilmService } from '../film.service';
import { Film } from '../film.model';
import { Acteur } from '../acteur.model';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-film-detail',
  imports: [RouterLink, DatePipe, NgClass],
  templateUrl: './film-detail.html',
  styleUrl: './film-detail.css'
})
export class FilmDetail {
  private filmService = inject(FilmService);
  private router = inject(Router);

  id = input.required<string>();
  film = signal<Film | null>(null);
  erreur = signal('');

  filmId = computed(() => Number(this.id()));

  ngOnInit() {
    this.charger();
  }

  charger() {
    this.filmService.getById(this.filmId()).subscribe({
      next: (data) => this.film.set(data),
      error: () => this.erreur.set('Film introuvable')
    });
  }

  estAncien(): boolean {
    const f = this.film();
    return f ? new Date(f.dateSortie).getFullYear() < 2000 : false;
  }

  supprimer() {
    this.filmService.supprimer(this.filmId()).subscribe({
      next: () => this.router.navigate(['/films']),
      error: () => this.erreur.set('Impossible de supprimer le film')
    });
  }
}