import { getPosts, getUsers } from "@/lib/user_data";

const ParallelDataFetcing = async () => {
  const [users, posts] = await Promise.all([getUsers(), getPosts()]);

  return (
    <div>
      <h1>ParallelDataFetcing</h1>
      <p>users: {users.length}</p>
      <p>posts: {posts.length}</p>
    </div>
  );
};

export default ParallelDataFetcing;
