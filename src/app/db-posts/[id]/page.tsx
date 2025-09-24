import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/post";

const PostDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  await connectDB();
  const data = await Post.findById(id).lean();
  const post = JSON.parse(JSON.stringify(data));
  return (
    <div>
      <h1>Post Details</h1>
      <h3>Title: {post.title}</h3>
      <h3>Author: {post.author}</h3>
      <h3>Description: {post.description}</h3>
    </div>
  );
};

export default PostDetails;
