export type Categorie = 'atelier' | 'conference' | 'competition' | 'sortie';

export const CATEGORIES: readonly { valeur: Categorie; libelle: string }[] = [
  { valeur: 'atelier', libelle: 'Atelier' },
  { valeur: 'conference', libelle: 'Conférence' },
  { valeur: 'competition', libelle: 'Compétition' },
  { valeur: 'sortie', libelle: 'Sortie' },
];

export interface Evenement {
  id: number;
  titre: string;
  description: string;
  categorie: Categorie;
  club: string;
  date: Date;
  lieu: string;
  capacite: number;
  placesReservees: number;
  gratuit: boolean;
}
export type NouvelEvenement = Omit<Evenement, 'id' | 'placesReservees'>;
export function placesRestantes(e: Evenement): number {
  return e.capacite - e.placesReservees;
}

export function estTermine(e: Evenement): boolean {
  return e.date.getTime() < Date.now();
}
