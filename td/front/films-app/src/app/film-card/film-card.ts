import { Component, input, output } from '@angular/core';
import { Film } from '../film.model';
import { RouterLink } from '@angular/router';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-film-card',
  imports: [RouterLink, DatePipe, NgClass],
  templateUrl: './film-card.html',
  styleUrl: './film-card.css'
})
export class FilmCard {
  film = input.required<Film>();
  supprimer = output<Film>();

  estAncien(): boolean {
    return new Date(this.film().dateSortie).getFullYear() < 2000;
  }

  onSupprimer() {
    this.supprimer.emit(this.film());
  }
}