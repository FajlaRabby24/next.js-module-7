import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/post";

const PostsPages = async () => {
  await connectDB();
  const posts = await Post.find().lean();
  //   console.log(posts);
  return (
    <div>
      <h1 className="mb-4">All Posts</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post._id as any} className="border p-4 rounded-lg shadow-md">
            <h2>{post.title}</h2>
            <p>Author: {post.author}</p>
            <p>{post.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostsPages;
