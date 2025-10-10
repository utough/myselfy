"use client";

import { usePosts } from "@/context/PostsContext";
import { v4 as uuid } from "uuid";

export function PostButton() {
  const { setPosts } = usePosts();

  const addPost = () => {
    setPosts((prev) => [
      {
        id: uuid(),
        caption: "新しい投稿",
        image: "",
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  return (
    <a href="/upload/">
      ➕
    </a>
  );
}
