import { BadgeCategorie } from './../badge-categorie/badge-categorie';
import { DatePipe } from '@angular/common';
import { Evenement,estTermine,placesRestantes } from './../../models/evenement';
import { Component,computed,input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EtatPlaces}from "../../pipes/etat-places";

@Component({
  imports: [DatePipe,RouterLink,BadgeCategorie,EtatPlaces],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly estFavori = input(false);


  readonly favori = output<Evenement>();

  protected readonly termine = computed(() => estTermine(this.evenement()));
  protected readonly restantes = computed(() => placesRestantes(this.evenement()));
}
