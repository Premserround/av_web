import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbar],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
constructor(private router: Router) {}

  goToEditProfile() {
    this.router.navigate(['/edit-profile']);
  }
}
