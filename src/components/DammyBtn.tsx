"use client";

import { Post } from "@/types/post";
import { useEffect, useState } from "react";

export default function DammyBtn() {
  

  // テスト用にダミー投稿を追加するボタン
  const addDummyPost = () => {
    const newPost: Post = {
      id: crypto.randomUUID(),
      image: "https://placehold.co/600x400",
      caption: "テスト投稿",
      createdAt: new Date().toISOString(),
    };
    setPosts([newPost, ...posts]); // 新しい投稿を先頭に追加
  };

  return (
    <div>
      <a href="" onClick={addDummyPost}>
        ➕
      </a>
    </div>
  );
}
