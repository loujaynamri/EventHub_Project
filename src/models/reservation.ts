export interface Reservation {
  id: number;
  evenementId: number;
  email: string;
  nbPlaces: number;
  telephone: string;
  dateReservation: Date;
   nomComplet: string;
}
export type SaisieReservation = Pick<Reservation, 'nomComplet' | 'telephone' | 'nbPlaces'>;
