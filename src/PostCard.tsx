import './PostCard.css'
import type { Post } from "./types";

export default function PostCard({ post }: { post: Post }) {
    return (
      <div className="Post">
        <h3>title = {post.title}</h3>
        <p>body = {post.body}</p>
        <h3> Name : {post.id} </h3>
      </div>
    );
}