"use client";

import { PostDB } from "@/types/post";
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
  return (
    <div>
      <h1 className="mb-4">All Posts</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post._id as any} className="border p-4 rounded-lg shadow-md">
            <h2>{post.title}</h2>
            <p>Author: {post.author}</p>
            <p>{post.description}</p>
            <button className="btn btn-error mt-2">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostsPages;
