"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { usePosts } from "@/context/PostsContext";
import { Post } from "@/types/post";
import { v4 as uuid } from "uuid";

export function UploadForm() {
  const { setPosts } = usePosts();
  const [image, setImage] = useState<string | null>(null);
  const [caption, setCaption] = useState("");

  // 画像選択時の処理
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // 投稿ボタン押下時
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!image) {
      alert("画像は必須です");
      return;
    }

    const newPost: Post = {
      id: uuid(),
      image,
      caption,
      createdAt: new Date().toISOString(),
    };

    setPosts((prev) => [newPost, ...prev]);

    // フォームリセット
    setImage(null);
    setCaption("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-4">
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {image && (
        <img
          src={image}
          alt="preview"
          className="w-full max-h-60 object-contain"
        />
      )}
      <input
        type="text"
        placeholder="キャプションを入力"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className="border p-2 rounded"
      />
      <button
        type="submit"
        className={`p-2 rounded text-white ${
          image ? "bg-blue-500" : "bg-gray-300 cursor-not-allowed"
        }`}
        disabled={!image}
      >
        投稿
      </button>
    </form>
  );
}
