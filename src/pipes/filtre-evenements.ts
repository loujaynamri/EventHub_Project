import{PipeTransform, Pipe} from '@angular/core';
import { Evenement,Categorie } from '../models/evenement';

export type FiltreCategorie = Categorie | 'toutes';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(
    evenements: readonly Evenement[],
    recherche: string,
    categorie: FiltreCategorie = 'toutes',
  ): Evenement[] {
    const terme = recherche.trim().toLowerCase();
    return evenements.filter(
      (e) =>
        (categorie === 'toutes' || e.categorie === categorie) &&
        (!terme || e.titre.toLowerCase().includes(terme) || e.club.toLowerCase().includes(terme)),
    );
  }
}
