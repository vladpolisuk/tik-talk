import { Profile } from './profile.interface';

export interface PostCreateDto {
	title: string;
	content: string;
	authorId: number;
}

export interface CommentCreateDto {
	text: string;
	authorId: number;
	postId: number;
}

export interface IComment {
	id: number;
	text: string;
	author: Profile;
	createdAt: string;
	updatedAt: string;
	postId: number;
	commentId: number;
}

export interface IPost {
	id: number;
	title: string;
	communityId: number;
	content: string;
	author: {
		id: number;
		username: string;
		avatarUrl: string;
		subscribersAmount: number;
		firstName: string;
		lastName: string;
		isActive: boolean;
		stack: string[];
		city: string;
		description: string;
	};
	images: string[];
	createdAt: string;
	updatedAt: string;
	likes: number;
	likesUsers: string[];
	comments: IComment[];
}
