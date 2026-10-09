import { Component, inject, input, signal, computed } from '@angular/core';
import { FilmService } from '../film.service';
import { ActeurService } from '../acteur.service';
import { Film } from '../film.model';
import { Acteur } from '../acteur.model';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-film-detail',
  imports: [RouterLink, DatePipe, NgClass, FormsModule],
  templateUrl: './film-detail.html',
  styleUrl: './film-detail.css'
})
export class FilmDetail {
  private filmService = inject(FilmService);
  private acteurService = inject(ActeurService);
  private router = inject(Router);

  id = input.required<string>();
  film = signal<Film | null>(null);
  tousLesActeurs = signal<Acteur[]>([]);
  acteurSelectionne = signal<number | null>(null);
  erreur = signal('');

  filmId = computed(() => Number(this.id()));

  acteursDisponibles = computed(() => {
    const film = this.film();
    const tous = this.tousLesActeurs();
    if (!film || !film.acteurs) return tous;
    const idsAssocies = film.acteurs.map(a => a.id);
    return tous.filter(a => !idsAssocies.includes(a.id));
  });

  ngOnInit() {
    this.charger();
    this.acteurService.getAll().subscribe({
      next: (data) => this.tousLesActeurs.set(data),
    });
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

  associer() {
    const acteurId = this.acteurSelectionne();
    if (!acteurId) return;
    this.filmService.associerActeur(this.filmId(), acteurId).subscribe({
      next: () => {
        this.charger();
        this.acteurSelectionne.set(null);
      },
      error: () => this.erreur.set('Association impossible')
    });
  }

  dissocier(acteurId: number) {
    this.filmService.dissocierActeur(this.filmId(), acteurId).subscribe({
      next: () => this.charger(),
      error: () => this.erreur.set('Dissociation impossible')
    });
  }
}