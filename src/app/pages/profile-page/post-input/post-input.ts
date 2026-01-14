import {
	Component,
	EventEmitter,
	HostBinding,
	inject,
	input,
	Output,
	Renderer2,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { AvatarCircle } from '../../../common-ui/avatar-circle/avatar-circle';
import { PostService } from '../../../data/services/post';
import { ProfileService } from '../../../data/services/profile';

@Component({
	selector: 'app-post-input',
	imports: [AvatarCircle, FormsModule],
	templateUrl: './post-input.html',
	styleUrl: './post-input.scss',
})
export class PostInput {
	isCommentInput = input(false);
	postId = input(0);

	r2 = inject(Renderer2);
	profileService = inject(ProfileService);
	postService = inject(PostService);

	profile = this.profileService.me;
	postText = '';
	postTitle = '';

	@Output() created = new EventEmitter();

	@HostBinding('class.comment')
	get isComment() {
		return this.isCommentInput();
	}

	onTextareaInput(event: Event) {
		const textarea = event.target as HTMLTextAreaElement;
		this.r2.setStyle(textarea, 'height', 'auto');
		this.r2.setStyle(textarea, 'height', textarea.scrollHeight + 'px');
	}

	async onCreatePost() {
		if ((!this.postTitle || !this.postText) && !this.isCommentInput) return;

		if (this.isCommentInput()) {
			await firstValueFrom(
				this.postService.createComment({
					text: this.postText,
					authorId: this.profileService.me()!.id,
					postId: this.postId(),
				})
			);

			this.postText = '';
			this.created.emit();

			return;
		}

		await firstValueFrom(
			this.postService.createPost({
				title: this.postTitle,
				content: this.postText,
				authorId: this.profileService.me()!.id,
			})
		);

		this.postText = '';
		this.postTitle = '';
	}
}
