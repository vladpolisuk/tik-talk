import { Component, effect, inject, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ProfileService } from '../../data/services/profile';
import { AvatarUpload } from './avatar-upload/avatar-upload';

@Component({
	selector: 'app-settings-page',
	imports: [ReactiveFormsModule, AvatarUpload],
	templateUrl: './settings-page.html',
	styleUrl: './settings-page.scss',
})
export class SettingsPage {
	fb = inject(FormBuilder);
	profileService = inject(ProfileService);
	successMessage = signal('');

	@ViewChild(AvatarUpload) avatarUploader: any;

	form = this.fb.group({
		firstName: ['', Validators.required],
		lastName: ['', Validators.required],
		username: [
			{
				value: '',
				disabled: true,
			},
			Validators.required,
		],
		description: [''],
		stack: [''],
	});

	constructor() {
		effect(() => {
			this.form.patchValue({
				...this.profileService.me(),
				stack: this.mergeStack(this.profileService.me()!.stack),
			});
		});
	}

	async onSave() {
		this.form.markAllAsTouched();
		this.form.updateValueAndValidity();

		if (this.form.invalid) return;

		if (this.avatarUploader.avatar) {
			firstValueFrom(
				this.profileService.uploadAvatar(this.avatarUploader.avatar)
			);
		}

		const response = await firstValueFrom(
			// @ts-ignore
			this.profileService.patchProfile({
				...this.form.value,
				stack: this.splitStack(this.form.value.stack),
			})
		);

		if (response.id === this.profileService.me()!.id) {
			this.successMessage.set('Изменения успешно сохранены!');
		}
	}

	splitStack(value: string | null | string[] | undefined) {
		if (!value) return [];
		if (Array.isArray(value)) return value;
		return value.split(', ');
	}

	mergeStack(value: string | null | string[] | undefined) {
		if (!value) return '';
		if (Array.isArray(value)) return value.join(', ');
		return value;
	}

	clearMessage() {
		this.successMessage.set('');
	}
}
