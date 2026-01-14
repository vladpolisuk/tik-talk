import {
	HttpHandlerFn,
	HttpInterceptorFn,
	HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import {
	BehaviorSubject,
	catchError,
	filter,
	switchMap,
	tap,
	throwError,
} from 'rxjs';
import { AuthService } from './auth';

let isRefreshing = new BehaviorSubject(false);

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
	const authService = inject(AuthService);

	if (!authService.access_token) {
		return next(req);
	}

	if (isRefreshing.value) {
		const newReq = addAuthHeader(req, authService.access_token);
		return next(newReq);
	}

	const newReq = addAuthHeader(req, authService.access_token);

	return next(newReq).pipe(
		catchError((error) => {
			if (error.status === 403) {
				return handleTokenRefresh(req, next, authService);
			}

			return throwError(() => error);
		})
	);
};

const handleTokenRefresh = (
	req: HttpRequest<unknown>,
	next: HttpHandlerFn,
	authService: AuthService
) => {
	if (!isRefreshing.value) {
		isRefreshing.next(true);

		return authService.refresh().pipe(
			switchMap(({ access_token }) => {
				const newReq = addAuthHeader(req, access_token);

				return next(newReq).pipe(
					tap(() => {
						isRefreshing.next(false);
					})
				);
			}),
			catchError((err) => {
				authService.logout();
				return throwError(() => err);
			})
		);
	}

	if (req.url.includes('refresh')) {
		const newReq = addAuthHeader(req, authService.access_token);
		return next(newReq);
	}

	return isRefreshing.pipe(
		filter((value) => !value),
		switchMap((res) => {
			const newReq = addAuthHeader(req, authService.access_token);
			return next(newReq);
		})
	);
};

const addAuthHeader = (req: HttpRequest<unknown>, token: string) => {
	return req.clone({
		setHeaders: { Authorization: `Bearer ${token}` },
	});
};
