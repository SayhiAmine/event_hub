import { Component, input , output , inject , computed} from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { DatePipe } from '@angular/common';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { Session } from '../../services/session';
import { EtatPlaces } from '../../pipes/etat-places';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, BadgeCategorie, EtatPlaces , RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {

  readonly session = inject(Session);
  readonly evenement = input.required<Evenement>();
  readonly favoriAjoute = output<number>();
  readonly termine = computed(() => {
  return this.evenement().date.getTime() < Date.now();
});
readonly placesRestantes = computed(() =>
  this.evenement().capacite -
  this.evenement().placesReservees
);

  ajouterFavori(): void {
  if (this.session.connecte()) {
    this.favoriAjoute.emit(this.evenement().id);
  }
}

}