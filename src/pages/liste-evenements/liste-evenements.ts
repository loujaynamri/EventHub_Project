import { Evenement , CATEGORIES} from '../../models/evenement';
import { Component,inject,signal } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FormsModule} from '@angular/forms';
import {Evenements}from "../../services/evenements";
import {CritereTri,TriEvenements} from "../../pipes/tri-evenements";
import {FiltreCategorie, FiltreEvenements } from '../../pipes/filtre-evenements';
@Component({
  imports: [CarteEvenement, FormsModule,TriEvenements, FiltreEvenements],
  selector: 'app-liste-evenements',
  styleUrl: './liste-evenements.css',
  templateUrl: './liste-evenements.html',
  standalone:true
})
export class ListeEvenements {
  protected readonly evenements = inject(Evenements);
  protected readonly categories = CATEGORIES;
  protected readonly recherche = signal('');
  protected readonly categorie = signal<FiltreCategorie>('toutes');
  protected readonly tri = signal<CritereTri>('date-asc');
  protected readonly favoris = signal<number[]>([]);
  protected basculerFavori(evenement: Evenement): void {
    this.favoris.update((ids) =>
      ids.includes(evenement.id) ? ids.filter((id) => id !== evenement.id) : [...ids, evenement.id],
    );
  }
  protected changerCategorie(event: Event): void {
    this.categorie.set((event.target as HTMLSelectElement).value as FiltreCategorie);
  }
   protected changerTri(event: Event): void {
    this.tri.set((event.target as HTMLSelectElement).value as CritereTri);
  }
}
