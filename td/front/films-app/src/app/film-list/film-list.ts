import { Component, inject, signal } from '@angular/core';
import { FilmService } from '../film.service';
import { Film } from '../film.model';
import { RouterLink } from '@angular/router';
import { FilmCard } from '../film-card/film-card';

@Component({
  selector: 'app-film-list',
  imports: [RouterLink, FilmCard],
  templateUrl: './film-list.html',
  styleUrl: './film-list.css'
})
export class FilmList {
  private filmService = inject(FilmService);
  films = signal<Film[]>([]);
  erreur = signal('');

  ngOnInit() {
    this.filmService.getAll().subscribe({
      next: (data) => this.films.set(data),
      error: () => this.erreur.set('Impossible de charger les films')
    });
  }

  onSupprimer(film: Film) {
    this.filmService.supprimer(film.id).subscribe({
      next: () => this.films.update(list => list.filter(f => f.id !== film.id)),
      error: () => this.erreur.set('Impossible de supprimer le film')
    });
  }
}