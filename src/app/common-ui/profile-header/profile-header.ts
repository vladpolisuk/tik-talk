import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Profile } from '../../data/interfaces/profile.interface';
import { ProfileService } from '../../data/services/profile';
import { AvatarCircle } from '../avatar-circle/avatar-circle';

@Component({
	selector: 'app-profile-header',
	imports: [RouterLink, AvatarCircle],
	templateUrl: './profile-header.html',
	styleUrl: './profile-header.scss',
})
export class ProfileHeader {
	profile = input<Profile>();
	profileService = inject(ProfileService);

	me = this.profileService.me();
}
