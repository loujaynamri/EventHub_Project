import {ValidatorFn} from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn {
  return (control) => {
    const demande = control.value;
    if (demande === null || demande === '' || demande === undefined) {
      return null;
    }
    return Number(demande) > restantes
      ? { placesDisponibles: { restantes, demande: Number(demande) } }
      : null;
  };
}
