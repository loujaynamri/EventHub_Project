import { Injectable, signal } from '@angular/core';
import { evenements } from '../donnees/evenements';
import { Evenement, NouvelEvenement } from '../models/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal<Evenement[]>(evenements.map((e) => ({ ...e })));

  /** Lecture seule : seuls les services modifient l'état (ET-06). */
  readonly liste = this._liste.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._liste().find((e) => e.id === id);
  }

  ajouter(donnees: NouvelEvenement): Evenement {
    const id = Math.max(0, ...this._liste().map((e) => e.id)) + 1;
    const nouveau: Evenement = { ...donnees, id, placesReservees: 0 };
    this._liste.update((liste) => [...liste, nouveau]); // immuable (ET-07)
    return nouveau;
  }

  /** delta > 0 : réservation ; delta < 0 : annulation. */
  modifierPlacesReservees(id: number, delta: number): void {
    this._liste.update((liste) =>
      liste.map((e) => (e.id === id ? { ...e, placesReservees: e.placesReservees + delta } : e)),
    );
  }
}
