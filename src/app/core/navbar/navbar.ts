import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../_services/authservice';
import { ICurrentUser } from '../../_models/user.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {
  user?: ICurrentUser;
  userSub!: Subscription;
  router: any;

  constructor(private authService: AuthService ) {}

  ngOnInit() {
    this.userSub = this.authService.currentUser$.subscribe((user) => {
      this.user = user || undefined;
    });
  }

  onLogout() {
    this.authService.logout();
  }

  ngOnDestroy() {
    this.userSub.unsubscribe();
  }
}
