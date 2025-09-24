export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface CommentsProps {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

export interface PostDB {
  _id: string;
  title: string;
  author: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  __v: number;
}
