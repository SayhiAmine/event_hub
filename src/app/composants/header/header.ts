import { Component, inject } from '@angular/core';
import { Router ,RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

 readonly session = inject(Session);

readonly reservations = inject(Reservations);
private router = inject(Router);

deconnecter(): void {

  this.session.deconnecter();

  this.router.navigate(['/evenements']);

}

}