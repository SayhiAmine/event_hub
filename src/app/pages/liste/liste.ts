import { Component, inject, signal, computed } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Session } from '../../services/session';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {

  readonly session = inject(Session);

  readonly service = inject(Evenements);

  readonly favoris = signal<number[]>([]);

  readonly nombreFavoris = computed(() => this.favoris().length);

  ajouterFavori(id: number): void {

      if (!this.session.connecte()) {
    return;
  }

  if (!this.favoris().includes(id)) {
    this.favoris.update(liste => [...liste, id]);
  }


  }

}