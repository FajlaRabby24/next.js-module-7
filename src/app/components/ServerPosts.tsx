import { Post } from "@/types/post";

const ServerPosts = async () => {
  await new Promise((res) => setTimeout(res, 2000));
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
    next: {
      //   revalidate: 60 * 60 * 24,
      tags: ["posts"],
    },
  });
  const posts = await res.json();
  //   console.log(posts);
  return (
    <div>
      <h1>Posts</h1>
      <ul className="list-disc space-y-2">
        {posts.map((post: Post) => (
          <li className="p-3 border rounded-xl " key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServerPosts;
