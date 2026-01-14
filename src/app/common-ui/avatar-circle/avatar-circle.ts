import { Component, input } from '@angular/core';
import { ImgUrlPipe } from '../../helpers/pipes/img-url-pipe';

@Component({
	selector: 'app-avatar-circle',
	imports: [ImgUrlPipe],
	templateUrl: './avatar-circle.html',
	styleUrl: './avatar-circle.scss',
})
export class AvatarCircle {
	url = input<string | undefined | null>('');
	alt = input<string | undefined>('');
}
