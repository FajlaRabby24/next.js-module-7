"use client";

import { PostDB } from "@/types/post";
import { useRouter } from "next/navigation";

const EditForm = ({ post }: { post: PostDB }) => {
  const router = useRouter();

  const updatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = e.target.title.value;
    const author = e.target.author.value;
    const description = e.target.description.value;

    try {
      await fetch(`/api/posts/${post._id}`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ title, author, description }),
      });

      alert("Post updated successfully!");
      router.push("/db-posts");
    } catch (error) {
      alert("Post not updated! please try again");
    }
  };
  return (
    <div>
      {" "}
      {/* update post  */}
      <form className="mb-6 space-x-2" onSubmit={updatePost}>
        <input
          type="text"
          placeholder="post title"
          name="title"
          defaultValue={post.title}
          className="input"
        />
        <input
          type="text"
          placeholder="post author"
          name="author"
          defaultValue={post.author}
          className="input"
        />
        <textarea
          placeholder="post description"
          name="description"
          defaultValue={post.description}
          className="input"
        />
        <button type="submit" className="btn mt-2 btn-primary">
          update Post
        </button>
      </form>
    </div>
  );
};

export default EditForm;
