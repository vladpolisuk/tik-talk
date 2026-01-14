import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { tap } from 'rxjs';
import { TokenResponse, UserLoginPayload } from './auth.interface';

@Injectable({
	providedIn: 'root',
})
export class AuthService {
	http = inject(HttpClient);
	cookie = inject(CookieService);
	router = inject(Router);
	constructor() {}

	baseApiUrl = 'https://icherniakov.ru/yt-course/auth';
	access_token = '';
	refresh_token = '';

	get isAuth() {
		if (!this.access_token) {
			this.access_token = this.cookie.get('access_token');
			this.refresh_token = this.cookie.get('refresh_token');
		}

		return !!this.access_token;
	}

	login(payload: UserLoginPayload) {
		const data = new FormData();

		data.append('username', payload.username);
		data.append('password', payload.password);

		return this.http
			.post<TokenResponse>(`${this.baseApiUrl}/token`, data)
			.pipe(
				tap({
					next: (data) => {
						this.saveTokens(data);
						console.log('Tokens received:', data);
					},
					error: (err) => {
						console.error('Error during login:', err);
					},
				})
			);
	}

	refresh() {
		const data = {
			refresh_token: this.refresh_token,
		};

		return this.http
			.post<TokenResponse>(`${this.baseApiUrl}/refresh`, data)
			.pipe(
				tap({
					next: (data) => {
						this.saveTokens(data);
						console.log('Tokens refreshed:', data);
					},
					error: (err) => {
						console.error('Error during token refresh:', err);
						this.logout();
					},
				})
			);
	}

	logout() {
		this.access_token = '';
		this.refresh_token = '';
		this.cookie.delete('access_token');
		this.cookie.delete('refresh_token');
		console.log('User logged out and tokens cleared.');
		this.router.navigate(['/login']);
	}

	saveTokens(data: TokenResponse) {
		this.access_token = data.access_token;
		this.refresh_token = data.refresh_token;
		this.cookie.set('access_token', this.access_token);
		this.cookie.set('refresh_token', this.refresh_token);
	}
}
