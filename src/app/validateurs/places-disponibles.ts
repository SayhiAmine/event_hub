import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export function placesDisponibles(
  restantes: number
): ValidatorFn {

  return (
    control: AbstractControl
  ): ValidationErrors | null => {

    const nbPlaces = control.value;

    if (nbPlaces === null || nbPlaces === '') {
      return null;
    }

    if (!Number.isInteger(nbPlaces)) {
      return { nombreEntier: true };
    }

    if (nbPlaces > restantes) {

      return {
        placesDisponibles: {
          demandees: nbPlaces,
          restantes: restantes
        }
      };

    }

    return null;

  };

}