import {
  Injectable,
  signal,
  computed,
  inject
} from '@angular/core';
import { Evenements } from './evenements';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';

@Injectable({
  providedIn: 'root'
})
export class Reservations {

  private evenements = inject(Evenements);

  private session = inject(Session);

  private prochainId = 1;

  private reservationsSignal = signal<Reservation[]>([]);

  readonly reservations =
    this.reservationsSignal.asReadonly();

  readonly mesReservations = computed(() => {

    const email = this.session.utilisateur()?.email;

    return this.reservations().filter(
      r => r.email === email
    );

  });

  readonly compteur = computed(() =>
    this.mesReservations().length
  );

  genererId(): number {

    return this.prochainId++;

  }

  ajouter(reservation: Reservation): boolean {

  const utilisateur = this.session.utilisateur();

  const evenement = this.evenements.getById(
    reservation.evenementId
  );

  if (
    !utilisateur ||
    reservation.email !== utilisateur.email ||
    !evenement ||
    evenement.date.getTime() <= Date.now() ||
    this.estDejaInscrit(reservation.evenementId) ||
    reservation.nbPlaces > 4
  ) {
    return false;
  }

  const resultat = this.evenements.reserverPlaces(
    reservation.evenementId,
    reservation.nbPlaces
  );

  if (!resultat) {
    return false;
  }

  this.reservationsSignal.update(
    liste => [...liste, reservation]
  );

  return true;

}

  estDejaInscrit(evenementId: number): boolean {

    return this.mesReservations().some(
      r => r.evenementId === evenementId
    );

  }

}