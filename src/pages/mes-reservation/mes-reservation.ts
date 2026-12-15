import { Component, inject,computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
@Component({
  imports: [RouterLink,DatePipe],
  selector: 'app-mes-reservation',
  styleUrl: './mes-reservation.css',
  templateUrl: './mes-reservation.html',
})
export class MesReservation {
    private readonly reservations = inject(Reservations);
    private readonly evenements = inject(Evenements);
    protected readonly lignes = computed(() =>
    this.reservations.mesReservations().map((reservation: {
nbPlaces: any;
dateReservation: string|number|Date;
id: number;
      evenementId: any; }) => ({
      reservation,
      evenement: this.evenements.trouver(reservation.evenementId),
    })),
  );

  protected annuler(id: number): void {
    this.reservations.annuler(id);
  }
}
