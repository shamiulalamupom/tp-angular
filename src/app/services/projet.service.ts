import { Injectable } from '@angular/core';

export type Projet = {
  id: number;
  nom: string;
  statut: string;
};

@Injectable({ providedIn: 'root' })
export class ProjetService {
  // SINGLE SOURCE OF TRUTH (components must not duplicate this)
  private projets: Projet[] = [
    { id: 1, nom: 'Projet A', statut: 'En cours' },
    { id: 2, nom: 'Projet B', statut: 'Terminé' },
  ];

  getAll(): Projet[] {
    return this.projets;
  }

  getById(id: number): Projet | undefined {
    return this.projets.find((p) => p.id === id);
  }

  add(nom: string, statut: string): void {
    const nextId = this.projets.length ? Math.max(...this.projets.map((p) => p.id)) + 1 : 1;
    this.projets.push({ id: nextId, nom, statut });
  }
}
