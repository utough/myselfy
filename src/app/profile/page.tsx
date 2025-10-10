"use client";

import { PostCard } from "@/components/PostCard";
import { usePosts } from "@/context/PostsContext";
import { useState } from "react";

export default function ProfilePosts() {
  const { posts } = usePosts();
  const [selectedPost, setSelectedPost] = useState<string | null>(null);

  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const selected = sortedPosts.find((p) => p.id === selectedPost);

  return (
    <div className="relative md:ml-20 md:mb-0 p-3 mb-20">
      <h2 className="pb-2 text-center md:text-left">プロフィールページ</h2>

      {/* モーダル */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="relative bg-white dark:bg-gray-900 max-w-sm w-[90%] rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()} // ← 背景クリックで閉じ、内部クリックは無効
          >
            <img
              src={selected.image}
              alt={selected.caption}
              className="w-full aspect-square object-cover"
            />
            <div className="p-3">
              <p className="text-sm">{selected.caption}</p>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(selected.createdAt).toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* 投稿グリッド */}
      <div className="grid grid-cols-3 gap-[2px] md:gap-2">
        {sortedPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onClick={() => setSelectedPost(post.id)}
          />
        ))}
      </div>
    </div>
  );
}
