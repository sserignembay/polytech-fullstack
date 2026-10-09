import { Component, inject } from '@angular/core';
import { FilmService } from '../film.service';
import { Film } from '../film.model';
import { RouterLink } from '@angular/router';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-film-list',
  imports: [RouterLink, DatePipe,NgClass],
  templateUrl: './film-list.html',
  styleUrl: './film-list.css'
})
export class FilmList{
  private filmService = inject(FilmService);
  films: Film[] = [];
  erreur = '';
  
  ngOnInit() {
    this.filmService.getAll().subscribe({
      next: (data) => this.films = data,
      error: ()=>this.erreur = 'Impossible de charger les films'
    });
}

estAncien(film: Film): boolean{
  return new Date(film.dateSortie).getFullYear() < 2000;
}
}