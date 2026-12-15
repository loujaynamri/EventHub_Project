import{ValidatorFn}from'@angular/forms';

export const dateFuture: ValidatorFn = (control) => {
  const valeur = control.value;
  if (!valeur) {
    return null;
  }
  const date = new Date(valeur);
  return Number.isNaN(date.getTime()) || date.getTime() <= Date.now() ? { dateFuture: true } : null;
};
