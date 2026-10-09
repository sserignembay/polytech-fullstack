import { Component, inject, signal } from '@angular/core';
import { FilmService } from '../film.service';
import { Film } from '../film.model';
import { RouterLink } from '@angular/router';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-film-list',
  imports: [RouterLink, DatePipe, NgClass],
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

  estAncien(film: Film): boolean {
    return new Date(film.dateSortie).getFullYear() < 2000;
  }
}