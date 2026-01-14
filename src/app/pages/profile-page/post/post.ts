import { DatePipe } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AvatarCircle } from '../../../common-ui/avatar-circle/avatar-circle';
import { IComment, IPost } from '../../../data/interfaces/post.interface';
import { PostService } from '../../../data/services/post';
import { PostInput } from '../post-input/post-input';
import { Comment } from './comment/comment';

@Component({
	selector: 'app-post',
	imports: [AvatarCircle, DatePipe, PostInput, Comment],
	templateUrl: './post.html',
	styleUrl: './post.scss',
})
export class Post implements OnInit {
	post = input<IPost>();
	postService = inject(PostService);

	comments = signal<IComment[] | null>(null);

	async ngOnInit() {
		this.comments.set(this.post()!.comments);
	}

	async onCreated() {
		const comments = await firstValueFrom(
			this.postService.getCommentsByPostId(this.post()!.id)
		);

		this.comments.set(comments);
	}
}
