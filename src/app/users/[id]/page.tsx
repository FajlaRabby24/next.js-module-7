import {
  getUser,
  getUserCommentsByPostId,
  getUsersPosts,
} from "@/lib/user_data";

interface UserDetailsProps {
  params: {
    id: string;
  };
}

const UserDetailsPage = async ({ params }: UserDetailsProps) => {
  // 1. fetch user details based on the dynamic route parameter
  const { id } = await params;
  const user = await getUser(id);

  // 2. fetch post by userId
  const posts = await getUsersPosts(user.id);
  // 3. fetch comments by postId
  const comments = await getUserCommentsByPostId(2);
  console.log(comments);
  return (
    <div>
      <h1>User Details by: {user.name}</h1>
      <p>Email: {user.email}</p>
      <h3>Posts</h3>
      <ul className="ml-6">
        {posts.map((post) => (
          <li className="list-disc" key={post.id}>
            {post.title}
          </li>
        ))}
      </ul>
      <h3 className="mt-4">Comments</h3>
      <ul className="ml-6">
        {comments.map((comment) => (
          <li className="list-disc" key={comment.id}>
            {comment.body}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDetailsPage;
