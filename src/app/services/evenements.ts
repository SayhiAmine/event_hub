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
}