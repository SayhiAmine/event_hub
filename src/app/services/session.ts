import { Injectable, signal, computed } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class Session {

  private utilisateurSignal = signal<Utilisateur | null>(null);

  readonly utilisateur = this.utilisateurSignal.asReadonly();

  readonly connecte = computed(() => this.utilisateur() !== null);

  readonly role = computed(() => this.utilisateur()?.role);

  connecter(email: string, password: string): boolean {

    if (email === 'etudiant@iset.tn' && password === 'etudiant123') {

      this.utilisateurSignal.set({
        email: email,
        nom: 'Étudiant',
        role: 'etudiant'
      });

      return true;
    }

    if (email === 'club@iset.tn' && password === 'club123') {

      this.utilisateurSignal.set({
        email: email,
        nom: 'Club',
        role: 'organisateur'
      });

      return true;
    }

    return false;
  }

  deconnecter(): void {
    this.utilisateurSignal.set(null);
  }
}