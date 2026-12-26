import { Component } from '@angular/core';
import {ReactiveFormsModule,FormGroup,FormControl, Validators} from '@angular/forms';
import { inject, signal } from '@angular/core';
import { Session } from '../../services/session';
import { Router , ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  private route = inject(ActivatedRoute);

  private session = inject(Session);

private router = inject(Router);

readonly erreurConnexion = signal('');

  readonly formulaire = new FormGroup({

    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email
      ]
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })

  });

 seConnecter(): void {

  this.erreurConnexion.set('');

  if (this.formulaire.invalid) {
    this.formulaire.markAllAsTouched();
    return;
  }

  const { email, password } =
    this.formulaire.getRawValue();

  const resultat =
    this.session.connecter(email, password);

  if (resultat) {

    const retour =
      this.route.snapshot.queryParamMap.get('retour');

    this.router.navigateByUrl(retour || '/evenements');

  } else {

    this.erreurConnexion.set(
      'Email ou mot de passe incorrect.'
    );

  }

}

get email() {
  return this.formulaire.controls.email;
}

get password() {
  return this.formulaire.controls.password;
}

}