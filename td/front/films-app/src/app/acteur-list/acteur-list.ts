import { Component, inject, signal } from '@angular/core';
import { ActeurService } from '../acteur.service';
import { Acteur } from '../acteur.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-acteur-list',
  imports: [RouterLink],
  templateUrl: './acteur-list.html',
  styleUrl: './acteur-list.css'
})
export class ActeurList {
  private acteurService = inject(ActeurService);
  acteurs = signal<Acteur[]>([]);
  erreur = signal('');

  ngOnInit() {
    this.acteurService.getAll().subscribe({
      next: (data) => this.acteurs.set(data),
      error: () => this.erreur.set('Impossible de charger les acteurs')
    });
  }
}