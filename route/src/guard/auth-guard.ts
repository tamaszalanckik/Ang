import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Auth } from '../service/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  
  return auth.loggedIn();
};
