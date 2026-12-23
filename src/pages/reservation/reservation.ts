import { Component,signal,numberAttribute,input,inject,computed,OnInit } from '@angular/core';
import { RouterLink} from '@angular/router';
import { Validators,ReactiveFormsModule,NonNullableFormBuilder} from '@angular/forms';
import { estTermine, placesRestantes } from '../../models/evenement';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-reservation',
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation implements OnInit {

  readonly id = input.required({ transform: numberAttribute });

  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly evenement = computed(() => this.evenements.trouver(this.id()));

  protected readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? placesRestantes(e) : 0;
  });
  protected readonly termine = computed(() => {
    const e = this.evenement();
    return e ? estTermine(e) : false;
  });
  protected readonly dejaInscrit = computed(() => this.reservations.aReserve(this.id()));

  protected form = this.creerFormulaire(0);

  ngOnInit(): void {
    this.form = this.creerFormulaire(this.restantes());
  }
  private creerFormulaire(restantes: number) {
    return this.fb.group({
      nomComplet: [this.session.utilisateur()?.nom ?? '', [Validators.required, nomComplet]],
      telephone: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      nbPlaces: [
        1,
        [Validators.required, Validators.min(1), Validators.max(4), placesDisponibles(restantes)],
      ],
      reglement: [false, Validators.requiredTrue],
    });
  }
  protected readonly echec = signal(false);
  protected readonly confirmee = signal(false);
  protected soumettre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valeurs = this.form.getRawValue();
    const resultat = this.reservations.ajouter(this.id(), {
    nomComplet: valeurs.nomComplet.trim(),
    telephone: valeurs.telephone,
    nbPlaces: Number(valeurs.nbPlaces),
    });
    this.confirmee.set(resultat !== null);
    this.echec.set(resultat === null);
  }
}
