import { Component, input, inject, computed } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {

  private reservations = inject(Reservations);

  readonly id = input.required<string>();

  private service = inject(Evenements);

  readonly evenement = computed(() => {
    return this.service.getById(Number(this.id()));
  });

  readonly termine = computed(() => {
    const e = this.evenement();

    return e ? e.date.getTime() < Date.now() : false;
  });

  readonly placesRestantes = computed(() => {
    const e = this.evenement();

    return e ? e.capacite - e.placesReservees : 0;
  });

  readonly tauxRemplissage = computed(() => {
    const e = this.evenement();

    if (!e || e.capacite <= 0) {
      return 0;
    }

    return Math.round(
      (e.placesReservees / e.capacite) * 100
    );
  });

  readonly dejaInscrit = computed(() => {
  return this.reservations.estDejaInscrit(
    Number(this.id())
  );
});

readonly peutReserver = computed(() => {
  return !!this.evenement()
    && !this.termine()
    && this.placesRestantes() > 0
    && !this.dejaInscrit();
});

}