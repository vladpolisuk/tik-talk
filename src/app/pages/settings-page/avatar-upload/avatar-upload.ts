import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Dnd } from '../../../common-ui/directives/dnd';

@Component({
	selector: 'app-avatar-upload',
	imports: [Dnd, FormsModule],
	templateUrl: './avatar-upload.html',
	styleUrl: './avatar-upload.scss',
})
export class AvatarUpload {
	preview = signal('/assets/avatar.jpg');

	avatar: File | null = null;

	fileBrowserHandler(event: Event) {
		if (!event.target) return;
		const file = (event.target as HTMLInputElement)?.files?.[0];
		this.processFile(file);
	}

	onFileDropped(file: File) {
		this.processFile(file);
	}

	private processFile(file?: File | null) {
		if (!file || !file.type.match('image')) return;

		const reader = new FileReader();

		reader.onload = (event) => {
			const path = event.target!.result?.toString() ?? '';
			this.preview.set(path);
		};

		reader.readAsDataURL(file);
		this.avatar = file;
	}
}
