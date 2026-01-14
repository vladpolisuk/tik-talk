import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AvatarCircle } from '../../common-ui/avatar-circle/avatar-circle';
import { ProfileHeader } from '../../common-ui/profile-header/profile-header';
import { ProfileService } from '../../data/services/profile';
import { PostFeed } from './post-feed/post-feed';

@Component({
	selector: 'app-profile-page',
	imports: [ProfileHeader, AsyncPipe, RouterLink, PostFeed, AvatarCircle],
	templateUrl: './profile-page.html',
	styleUrl: './profile-page.scss',
})
export class ProfilePage {
	profileService = inject(ProfileService);
	route = inject(ActivatedRoute);

	me = toObservable(this.profileService.me);
	subscribers = this.profileService.getSubscribersShortList(5);

	profile = this.route.params.pipe(
		switchMap(({ id }) => {
			if (id === 'me') return this.me;
			return this.profileService.getAccount(id);
		})
	);
}
