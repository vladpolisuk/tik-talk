import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth';

export const canActivateAuth = () => {
	const isLoggedIn = inject(AuthService).isAuth;

	if (isLoggedIn) {
		console.log('authenticated');
		return true;
	}

	console.log('not authenticated');

	return inject(Router).createUrlTree(['/login']);
};
