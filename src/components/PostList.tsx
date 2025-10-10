"use client";

import { usePosts } from "@/context/PostsContext";
import { PostCard } from "./PostCard";

export function PostList() {
  const { posts } = usePosts();

  return (
    <div className="mb-20 md:ml-20 md:mb-5">
      <ul className="flex flex-col max-w-11/12 md:max-w-3/5 mx-auto">
        {posts.map((post) => (
          <li
            key={post.id}
            className="mt-7 pb-7 grid border-b border-b-gray-500"
          >
            {/* 投稿1件分をPostCardに任せる */}
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}
