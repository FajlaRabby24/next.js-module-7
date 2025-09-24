import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/post";
import EditForm from "./EditForm";

interface EditPostProps {
  params: {
    id: string;
  };
}

const EditPost = async ({ params }: EditPostProps) => {
  const { id } = await params;
  await connectDB();
  const data = await Post.findById(id).lean();
  const post = JSON.parse(JSON.stringify(data));

  if (!post) {
    return <div>Post not found!</div>;
  }
  return (
    <div>
      <h1 className="mb-2">Edit Post</h1>
      <EditForm post={post} />
    </div>
  );
};

export default EditPost;
