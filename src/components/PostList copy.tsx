"use client";

import { usePosts } from "@/context/PostsContext";

export function PostList() {
  const { posts } = usePosts();

  function timeAgo(dateString: string) {
    const date = new Date(dateString);
    const diff = (Date.now() - date.getTime()) / 1000; // 秒

    if (diff < 60) return `${Math.floor(diff)}秒前`;
    if (diff < 3600) return `${Math.floor(diff / 60)}分前`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}時間前`;
    return `${Math.floor(diff / 86400)}日前`;
  }

  return (
    <div className="mb-20 md:ml-20 md:mb-5">
      <ul className="flex flex-col max-w-11/12 md:max-w-3/5 mx-auto">
        {posts.map((post) => (
          <li
            key={post.id}
            className="mt-7 pb-7 grid border-b-1 border-b-gray-500"
          >
            <div className="mb-3 text-gray-500">
              <span className="font-bold dark:text-white">わたし・</span>
              {timeAgo(post.createdAt)}
            </div>
            <div className="overflow-hidden aspect-square">
              {post.image && (
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover rounded"
                />
              )}
            </div>
            <p className="mt-2 font-bold text-sm">{post.caption}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
