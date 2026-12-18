import { use } from "react";
import type { Post } from "./types";
import PostCard from "./PostCard";

interface PostsProps {
  postsDataPromise: Promise<Post[]>;
}

function Posts({ postsDataPromise }: PostsProps) {
  const posts = use(postsDataPromise);

  return (
    <div>
      {posts.map((post) => (
        <article key={post.id}>
          <PostCard post={post} />
        </article>
      ))}
    </div>
  );
}

export default Posts;
