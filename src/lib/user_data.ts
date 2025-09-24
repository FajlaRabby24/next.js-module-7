import { CommentsProps, Post } from "@/types/post";
import { User } from "@/types/user";

export const getUser = async (id: string): Promise<User> => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) {
    throw new Error(`Faild to fatch users`);
  }
  return res.json();
};

export const getUsersPosts = async (userId: number): Promise<Post[]> => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );
  if (!res.ok) {
    throw new Error("Faild to fetch user posts!");
  }
  return res.json();
};

// getUserCommentsByPostId
export const getUserCommentsByPostId = async (
  postId: number
): Promise<CommentsProps[]> => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
  );
  if (!res.ok) {
    throw new Error("Faild to fetch user posts!");
  }
  return await res.json();
};

export const getUsers = async (): Promise<User[]> => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
  if (!res.ok) {
    throw new Error("Faild to fetch user posts!");
  }
  return await res.json();
};

export const getPosts = async (): Promise<Post[]> => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  if (!res.ok) {
    throw new Error("Faild to fetch user posts!");
  }
  return await res.json();
};
