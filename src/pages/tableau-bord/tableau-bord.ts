import { Component , computed,inject} from '@angular/core';
import {RouterLink} from "@angular/router";
import {Evenements} from "../../services/evenements";
import {Evenement,estTermine,placesRestantes} from "../../models/evenement";

function tauxRemplissage(e: Evenement): number {
  return e.capacite > 0 ? (e.placesReservees / e.capacite) * 100 : 0;
}

@Component({
  selector: 'app-tableau-bord',
  imports: [RouterLink],
  styleUrl: './tableau-bord.css',
  templateUrl: './tableau-bord.html',
})
export class TableauBord {
  private readonly evenements = inject(Evenements);
  protected readonly total = computed(() => this.evenements.liste().length);
  protected readonly aVenir = computed(
    () => this.evenements.liste().filter((e) => !estTermine(e)).length,
  );

  protected readonly placesReservees = computed(() =>
    this.evenements.liste().reduce((somme, e) => somme + e.placesReservees, 0),
  );

  protected readonly complets = computed(
    () => this.evenements.liste().filter((e) => placesRestantes(e) <= 0).length,
  );

  protected readonly tauxMoyen = computed(() => {
    const liste = this.evenements.liste();
    if (liste.length === 0) return 0;
    const somme = liste.reduce((s, e) => s + tauxRemplissage(e), 0);
    return Math.round(somme / liste.length);
  });

  protected readonly plusDemande = computed(() =>
    this.evenements.liste().reduce<Evenement | null>(
      (max, e) => (!max || e.placesReservees > max.placesReservees ? e : max),
      null,
    ),
  );

  protected readonly classement = computed(() =>
    this.evenements
      .liste()
      .map((e) => ({ ...e, taux: Math.round(tauxRemplissage(e)) }))
      .sort((a, b) => b.taux - a.taux),
  );
}
