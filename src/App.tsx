
import { Suspense } from "react";
import "./App.css";
import Posts from "./Posts.tsx";
import type { Post } from "./types.ts";

const postsDataPromise = async (): Promise<Post[]> => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  return data;
};


function App() {
  return (
    <Suspense fallback={<p>Loading posts data...</p>}>
      <Posts postsDataPromise={postsDataPromise()}>
      </Posts>
    </Suspense>
  );
}

export default App;
