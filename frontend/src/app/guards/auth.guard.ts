import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.authService.isLoggedIn) {
      // Check if route is restricted by role
      const expectedRole = route.data['role'];
      if (expectedRole && this.authService.role !== expectedRole) {
        // role not authorized, redirect to their respective dashboard
        this.redirectBasedOnRole(this.authService.role);
        return false;
      }
      return true;
    }

    // not logged in, redirect to login page with the return url
    this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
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
