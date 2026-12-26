import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type TypeTri = 'dateAsc' | 'dateDesc' | 'places';

@Pipe({
  name: 'triEvenements',
  standalone: true,
  pure: true
})
export class TriEvenements implements PipeTransform {

  transform(
    evenements: Evenement[],
    tri: TypeTri = 'dateAsc'
  ): Evenement[] {

    const copie = [...evenements];

    switch (tri) {

      case 'dateAsc':
        return copie.sort((a, b) =>
          a.date.getTime() - b.date.getTime()
        );

      case 'dateDesc':
        return copie.sort((a, b) =>
          b.date.getTime() - a.date.getTime()
        );

      case 'places':
        return copie.sort((a, b) =>
          (b.capacite - b.placesReservees) -
          (a.capacite - a.placesReservees)
        );

      default:
        return copie;
    }
  }
}