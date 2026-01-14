import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ProfileService } from '../../data/services/profile';
import { AvatarCircle } from '../avatar-circle/avatar-circle';
import { SubscribersCard } from './subscribers-card/subscribers-card';

@Component({
	selector: 'app-sidebar',
	imports: [
		CommonModule,
		RouterLink,
		RouterLinkActive,
		SubscribersCard,
		AvatarCircle,
	],
	templateUrl: './sidebar.html',
	styleUrl: './sidebar.scss',
})
export class Sidebar {
	profileService = inject(ProfileService);

	me = this.profileService.me;
	subscribers = this.profileService.getSubscribersShortList();

	menuItems = [
		{
			label: 'Моя страница',
			icon: {
				src: '/assets/home.svg',
				alt: 'Home Icon',
			},
			link: '/profile/me',
		},
		{
			label: 'Чаты',
			icon: {
				src: '/assets/chat.svg',
				alt: 'Chat Icon',
			},
			link: '/chats',
		},
		{
			label: 'Поиск',
			icon: {
				src: '/assets/search.svg',
				alt: 'Search Icon',
			},
			link: '/search',
		},
	];

	ngOnInit() {
		firstValueFrom(this.profileService.getMe());
	}
}
