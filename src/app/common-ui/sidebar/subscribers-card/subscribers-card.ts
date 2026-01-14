import { Component, Input } from '@angular/core';
import { Profile } from '../../../data/interfaces/profile.interface';
import { AvatarCircle } from '../../avatar-circle/avatar-circle';

@Component({
	selector: 'app-subscribers-card',
	imports: [AvatarCircle],
	templateUrl: './subscribers-card.html',
	styleUrl: './subscribers-card.scss',
})
export class SubscribersCard {
	@Input() profile!: Profile;
}
