import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS } from '../donnees/evenements';

@Injectable({
  providedIn: 'root'
})
export class Evenements {

  private evenementsSignal = signal<Evenement[]>(EVENEMENTS);

  readonly evenements = this.evenementsSignal.asReadonly();

  getById(id: number): Evenement | undefined {
    return this.evenements().find(e => e.id === id);
  }

  reserverPlaces(id: number, nbPlaces: number): boolean {

  const evenement = this.getById(id);

  if (
    !evenement ||
    !Number.isInteger(nbPlaces) ||
    nbPlaces < 1 ||
    nbPlaces > evenement.capacite - evenement.placesReservees
  ) {
    return false;
  }

  this.evenementsSignal.update(liste =>
    liste.map(e =>
      e.id === id
        ? {
            ...e,
            placesReservees: e.placesReservees + nbPlaces
          }
        : e
    )
  );

  return true;

}
}