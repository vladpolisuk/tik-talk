import { Component, inject, OnDestroy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
	debounceTime,
	distinctUntilChanged,
	startWith,
	Subscription,
	switchMap,
} from 'rxjs';
import { ProfileService } from '../../../data/services/profile';

@Component({
	selector: 'app-profile-filters',
	imports: [ReactiveFormsModule],
	templateUrl: './profile-filters.html',
	styleUrl: './profile-filters.scss',
})
export class ProfileFilters implements OnDestroy {
	fb = inject(FormBuilder);
	profileService = inject(ProfileService);

	formSubscription: Subscription | null = null;

	searchForm = this.fb.group({
		firstName: [''],
		lastName: [''],
		stack: [''],
	});

	constructor() {
		this.formSubscription = this.searchForm.valueChanges
			.pipe(
				startWith({}),
				debounceTime(300),
				distinctUntilChanged(),
				switchMap((val) => {
					return this.profileService.filterProfiles(val);
				})
			)
			.subscribe();
	}

	ngOnDestroy() {
		this.formSubscription?.unsubscribe();
	}
}
