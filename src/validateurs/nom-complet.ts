import{ValidatorFn}from'@angular/forms';

export const nomComplet: ValidatorFn = (control) => {
const valeur=String(control.value ?? '').trim();
if(!valeur){
  return null;
}
  return valeur.split(/\s+/).length >= 2 ? null : { nomComplet: true };
}
