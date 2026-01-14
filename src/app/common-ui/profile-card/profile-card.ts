import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Profile } from '../../data/interfaces/profile.interface';
import { AvatarCircle } from '../avatar-circle/avatar-circle';

@Component({
	selector: 'app-profile-card',
	imports: [RouterLink, AvatarCircle],
	templateUrl: './profile-card.html',
	styleUrl: './profile-card.scss',
})
export class ProfileCard {
	@Input() profile!: Profile;
}
