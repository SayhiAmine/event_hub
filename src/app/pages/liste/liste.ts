import { Component, inject, signal, computed } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Session } from '../../services/session';
import { FormsModule } from '@angular/forms';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { Categorie } from '../../modeles/evenement';
import { TriEvenements , TypeTri } from '../../pipes/tri-evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement , FormsModule , FiltreEvenements , TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {

  readonly session = inject(Session);

  readonly service = inject(Evenements);

  readonly favoris = signal<number[]>([]);

  readonly nombreFavoris = computed(() => this.favoris().length);
  
  recherche = '';
 categorie: Categorie | 'toutes' = 'toutes';
 tri: TypeTri = 'dateAsc';
  ajouterFavori(id: number): void {

      if (!this.session.connecte()) {
    return;
  }

  if (!this.favoris().includes(id)) {
    this.favoris.update(liste => [...liste, id]);
  }


  }

}