import { Component, inject, input, computed ,effect} from '@angular/core';
import {ReactiveFormsModule,FormGroup,FormControl,Validators} from '@angular/forms';
import { Evenements } from '../../services/evenements';
import { Session } from '../../services/session';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';
import { signal } from '@angular/core';

import { Reservations } from '../../services/reservations';

import {
  Reservation as ReservationModele
} from '../../modeles/reservation';


@Component({
  selector: 'app-reservation',
  imports: [RouterLink, DatePipe, ReactiveFormsModule],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation {
readonly reservationReussie = signal(false);

readonly nombrePlacesReservees = signal(0);

  private reservations = inject(Reservations);

readonly erreurReservation = signal('');

  readonly id = input.required<string>();

  private service = inject(Evenements);

  readonly session = inject(Session);

  readonly evenement = computed(() => {
    return this.service.getById(Number(this.id()));
  });

  readonly utilisateur = this.session.utilisateur;

  readonly placesRestantes = computed(() => {

    const e = this.evenement();

    return e ? e.capacite - e.placesReservees : 0;

  });

 readonly formulaire = new FormGroup({

 nomComplet: new FormControl(
  this.utilisateur()?.nom ?? '',
  {
    nonNullable: true,
    validators: [
      Validators.required,
      nomComplet
    ]
  }
),

  telephone: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.pattern(/^[0-9]{8}$/)
    ]
  }),

  nbPlaces: new FormControl<number | null>(1, {
    validators: [
      Validators.required,
      Validators.min(1),
      Validators.max(4)
    ]
  }),

  acceptation: new FormControl(false, {
    nonNullable: true,
    validators: [
      Validators.requiredTrue
    ]
  })

});

constructor() {

  effect(() => {

    const restantes = this.placesRestantes();

    this.formulaire.controls.nbPlaces.setValidators([

      Validators.required,
      Validators.min(1),
      Validators.max(4),
      placesDisponibles(restantes)

    ]);

    this.formulaire.controls.nbPlaces.updateValueAndValidity();

  });

}
reserver(): void {

  this.erreurReservation.set('');
  if (this.reservationReussie()) {
  return;
}

  // 1. Vérifier le formulaire

  if (this.formulaire.invalid) {

    this.formulaire.markAllAsTouched();

    return;

  }

  // 2. Récupérer l'événement et l'utilisateur

  const evenement = this.evenement();

  const utilisateur = this.utilisateur();

  if (!evenement || !utilisateur) {

    this.erreurReservation.set(
      'Événement ou utilisateur introuvable.'
    );

    return;

  }

  // 3. Vérifier si l'événement est terminé

  if (evenement.date.getTime() <= Date.now()) {

    this.erreurReservation.set(
      'Cet événement est terminé.'
    );

    return;

  }

  // 4. Vérifier si l'utilisateur est déjà inscrit

  if (this.reservations.estDejaInscrit(evenement.id)) {

    this.erreurReservation.set(
      'Vous êtes déjà inscrit à cet événement.'
    );

    return;

  }

  // 5. Récupérer les données du formulaire

  const valeurs = this.formulaire.getRawValue();

  // 6. Vérifier les places disponibles

  if (
    valeurs.nbPlaces === null ||
    !Number.isInteger(valeurs.nbPlaces) ||
    valeurs.nbPlaces < 1 ||
    valeurs.nbPlaces > 4 ||
    valeurs.nbPlaces > this.placesRestantes()
  ) {

    this.erreurReservation.set(
      'Nombre de places invalide ou insuffisant.'
    );

    return;

  }

  // 7. Construire la réservation

  const nouvelleReservation: ReservationModele = {

    id: this.reservations.genererId(),

    evenementId: evenement.id,

    email: utilisateur.email,

    nbPlaces: valeurs.nbPlaces,

    telephone: valeurs.telephone,

    dateReservation: new Date()

  };

  // 8. Enregistrer la réservation

  const resultat = this.reservations.ajouter(
  nouvelleReservation
);

if (!resultat) {

  this.erreurReservation.set(
    'Impossible de réserver ces places.'
  );

  return;

}

this.nombrePlacesReservees.set(
  nouvelleReservation.nbPlaces
);

this.reservationReussie.set(true);
}

get nomComplet() {
  return this.formulaire.controls.nomComplet;
}

get telephone() {
  return this.formulaire.controls.telephone;
}

get nbPlaces() {
  return this.formulaire.controls.nbPlaces;
}

get acceptation() {
  return this.formulaire.controls.acceptation;
}

}