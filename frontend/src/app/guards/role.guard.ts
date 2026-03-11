import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const expectedRole = route.data['role'];

    // Check if the user is logged in
    if (!this.authService.isLoggedIn) {
      this.router.navigate(['/login']);
      return false;
    }

    // Check if the user's role matches the expected role for the route
    if (this.authService.role !== expectedRole) {
      this.redirectBasedOnRole(this.authService.role);
      return false;
    }

    return true;
  }

  private redirectBasedOnRole(role: string | null) {
      switch(role) {
          case 'ROLE_FARMER': this.router.navigate(['/farmer']); break;
          case 'ROLE_ADMIN': this.router.navigate(['/admin']); break;
          case 'ROLE_VENDOR': this.router.navigate(['/vendor']); break;
          default: this.router.navigate(['/']);
      }
  }
}
