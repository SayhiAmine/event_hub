import { Injectable, signal, computed, inject } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';

@Injectable({
  providedIn: 'root'
})
export class Reservations {

  private session = inject(Session);

  private reservationsSignal = signal<Reservation[]>([]);

  readonly reservations = this.reservationsSignal.asReadonly();

  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;

    return this.reservations().filter(r => r.email === email);
  });

  readonly compteur = computed(() => {
    return this.mesReservations().length;
  });

  ajouter(reservation: Reservation): void {
    this.reservationsSignal.update(liste => [
      ...liste,
      reservation
    ]);
  }

  estDejaInscrit(evenementId: number): boolean {
    return this.mesReservations().some(
      r => r.evenementId === evenementId
    );
  }

}