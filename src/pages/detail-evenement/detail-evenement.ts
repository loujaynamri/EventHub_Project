import { Component, computed, inject, input } from '@angular/core';
import { EnTete } from '../../composants/en-tete/en-tete';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { placesRestantes } from '../../models/evenement';
import { EtatPlaces } from '../../pipes/etat-places';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  imports: [EnTete,DatePipe,RouterLink,BadgeCategorie,EtatPlaces],
  selector: 'app-detail-evenement',
  styleUrl: './detail-evenement.css',
  templateUrl: './detail-evenement.html',
})
export class DetailEvenement {
  readonly id = input.required({ transform: numberAttribute });
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  protected readonly evenement = computed(() => this.evenements.trouver(this.id()));
   protected readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? placesRestantes(e) : 0;
  });
    protected readonly termine = computed(() => {
    const e = this.evenement();
    return e ? estTermine(e) : false;
  });
  protected readonly complet = computed(() => this.restantes() <= 0);
  protected readonly taux = computed(() => {
    const e = this.evenement();
    return e ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });
  protected readonly dejaInscrit = computed(() => this.reservations.aReserve(this.id()));
}
