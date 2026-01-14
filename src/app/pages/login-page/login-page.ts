import { Component, inject, signal } from '@angular/core';
import {
	FormControl,
	FormGroup,
	ReactiveFormsModule,
	Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth';

@Component({
	selector: 'app-login-page',
	imports: [ReactiveFormsModule],
	templateUrl: './login-page.html',
	styleUrl: './login-page.scss',
})
export class LoginPage {
	authService = inject(AuthService);
	router = inject(Router);

	isPasswordVisible = signal(false);

	form = new FormGroup({
		username: new FormControl('', [
			Validators.required,
			Validators.minLength(3),
			Validators.maxLength(20),
		]),
		password: new FormControl('', Validators.required),
	});

	onSubmit() {
		if (!this.form.valid) {
			console.error('Form is invalid');
			return;
		}

		const { username, password } = this.form.value;

		if (typeof username !== 'string' || typeof password !== 'string') {
			console.error('Invalid form data');
			return;
		}

		const payload = { username, password };

		this.authService.login(payload).subscribe({
			next: (user) => {
				console.log('Login successful', user);
				this.router.navigate(['/']);
			},
			error: (err) => {
				console.error('Login failed', err);
			},
		});
	}
}
