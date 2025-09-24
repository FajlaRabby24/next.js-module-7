"use client";

import { PostDB } from "@/types/post";
import Link from "next/link";
import { useEffect, useState } from "react";

const PostsPages = () => {
  // 1st approch
  // await connectDB();
  // const posts = await Post.find().lean();
  //   console.log(posts);

  // 2nd approch
  const [posts, setPosts] = useState<PostDB[]>([]);
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = e.target.title.value;
    const author = e.target.author.value;
    const description = e.target.description.value;

    try {
      await fetch("/api/posts", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ title, author, description }),
      });
      alert("post created successfully!");
      fetchPosts();
      e.target.title.value = "";
      e.target.author.value = "";
      e.target.description.value = "";
    } catch (error) {
      alert("Error createing post");
    }
  };

  // delte post
  const deletePost = async (id: string) => {
    try {
      await fetch(`/api/posts/${id}`, {
        method: "DELETE",
      });
      alert("post deleted successfully!");
      fetchPosts();
    } catch (error) {
      alert("Error deleting post");
    }
  };
  return (
    <div>
      <h1 className="mb-4">All Posts</h1>
      {/* create post  */}
      <form className="mb-6 space-x-2" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="post title"
          name="title"
          className="input"
        />
        <input
          type="text"
          placeholder="post author"
          name="author"
          className="input"
        />
        <textarea
          placeholder="post description"
          name="description"
          className="input"
        />
        <button type="submit" className="btn mt-2 btn-primary">
          Add Post
        </button>
      </form>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post._id as any} className="border p-4 rounded-lg shadow-md">
            <Link href={`/db-posts/${post._id}`}>
              <h2>{post.title}</h2>
            </Link>
            <Link href={`/db-posts/${post._id}/edit`}>
              <button className="btn mt-2 mr-2  btn-warning">Edit</button>
            </Link>
            <button
              onClick={() => deletePost(post._id)}
              className="btn btn-error mt-2"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostsPages;
