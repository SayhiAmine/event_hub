import {
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

export function nomComplet(
  control: AbstractControl
): ValidationErrors | null {

  const nom = control.value as string;

  if (!nom) {
    return null;
  }

  const mots = nom.trim().split(/\s+/);

  if (mots.length < 2) {
    return { nomComplet: true };
  }

  return null;

}