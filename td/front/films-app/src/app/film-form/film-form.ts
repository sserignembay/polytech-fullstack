import { Component, inject, input, signal, OnInit } from '@angular/core';
import { FilmService } from '../film.service';
import { Film } from '../film.model';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-film-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './film-form.html',
  styleUrl: './film-form.css'
})
export class FilmForm implements OnInit {
  private filmService = inject(FilmService);
  private router = inject(Router);

  id = input<string>();
  erreur = signal('');

  film: Partial<Film> = {
    titre: '',
    realisateur: '',
    dateSortie: '',
    genre: ''
  };

  genres = ['ACTION', 'COMEDIE', 'DRAME', 'HORREUR', 'SCIENCE_FICTION', 'THRILLER'];

  estModification = false;

  ngOnInit() {
    const idValue = this.id();
    if (idValue) {
      this.estModification = true;
      this.filmService.getById(Number(idValue)).subscribe({
        next: (data) => this.film = data,
        error: () => this.erreur.set('Film introuvable')
      });
    }
  }

  enregistrer() {
    if (this.estModification) {
      this.filmService.modifier(Number(this.id()), this.film).subscribe({
        next: () => this.router.navigate(['/films', this.id()]),
        error: () => this.erreur.set('Impossible de modifier le film')
      });
    } else {
      this.filmService.creer(this.film).subscribe({
        next: (created) => this.router.navigate(['/films', created.id]),
        error: () => this.erreur.set('Impossible de créer le film')
      });
    }
  }
}