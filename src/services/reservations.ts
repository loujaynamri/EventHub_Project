import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation, SaisieReservation } from '../models/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);

  private readonly _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();

  /** Réservations de l'utilisateur connecté uniquement (EF-07). */
  readonly mesReservations = computed(() => {
    const utilisateur = this.session.utilisateur();
    return utilisateur ? this._liste().filter((r) => r.email === utilisateur.email) : [];
  });


  readonly nombre = computed(() => this.mesReservations().length);

  aReserve(evenementId: number): boolean {
    return this.mesReservations().some((r) => r.evenementId === evenementId);
  }

  ajouter(evenementId: number, saisie: SaisieReservation): Reservation | null {
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return null;
    }
    const reservation: Reservation = {
      ...saisie,
      id: Math.max(0, ...this._liste().map((r) => r.id)) + 1,
      evenementId,
      email: utilisateur.email,
      dateReservation: new Date(),
    };
    this._liste.update((liste) => [...liste, reservation]);
    this.evenements.modifierPlacesReservees(evenementId, saisie.nbPlaces);
    return reservation;
  }

  annuler(id: number): void {
    const reservation = this._liste().find((r) => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update((liste) => liste.filter((r) => r.id !== id));
    this.evenements.modifierPlacesReservees(reservation.evenementId, -reservation.nbPlaces);
  }
}
