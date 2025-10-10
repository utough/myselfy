"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

type Post = {
  id: string;
  image: string;
  caption: string;
  createdAt: string;
};

export default function EditPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [caption, setCaption] = useState("");

  // 投稿を読み込む
  useEffect(() => {
    const saved = localStorage.getItem("posts");
    if (saved) {
      const posts: Post[] = JSON.parse(saved);
      const target = posts.find((p) => p.id === id);
      if (target) {
        setPost(target);
        setCaption(target.caption);
      }
    }
  }, [id]);

  const handleSave = () => {
    if (!post) return;
    const saved = localStorage.getItem("posts");
    if (saved) {
      const posts: Post[] = JSON.parse(saved);
      const updated = posts.map((p) =>
        p.id === post.id ? { ...p, caption } : p
      );
      localStorage.setItem("posts", JSON.stringify(updated));
      router.push("/"); // 保存後トップに戻る
    }
  };

  if (!post) return <p>投稿が見つかりません</p>;

  return (
    <div className="p-4">
      <h1 className="text-lg font-bold mb-4">投稿を編集</h1>
      <img src={post.image} alt="" className="w-full rounded mb-4" />
      <textarea
        className="w-full border rounded p-2"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />
      <button
        onClick={handleSave}
        className="mt-4 w-full bg-blue-500 text-white rounded p-2"
      >
        保存
      </button>
      <button
        onClick={() => {
          const saved = localStorage.getItem("posts");
          if (saved) {
            const posts: Post[] = JSON.parse(saved);
            const updated = posts.filter((p) => p.id !== post.id);
            localStorage.setItem("posts", JSON.stringify(updated));
            location.reload(); // 簡易的に再読み込み
          }
        }}
        className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
      >
        この投稿を削除
      </button>
    </div>
  );
}
