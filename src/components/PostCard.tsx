"use client";

import { Post } from "@/types/post";
import { MoreVertical, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type PostCardProps = {
  post: Post;
  onClick?: (post: Post) => void;
};

export function PostCard({ post, onClick }: PostCardProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);

  // ✅ LocalStorageからいいね済みデータを読み込む
  useEffect(() => {
    const storedLikes = localStorage.getItem("likedPosts");
    if (storedLikes) {
      setLikedPosts(JSON.parse(storedLikes));
    }
  }, []);

  // ✅ 現在の投稿がいいね済みか判定
  const isLiked = likedPosts.includes(post.id);

  // ✅ クリックでいいねトグル
  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation(); // 投稿クリックイベントを止める
    const updatedLikes = isLiked
      ? likedPosts.filter((id) => id !== post.id)
      : [...likedPosts, post.id];
    setLikedPosts(updatedLikes);
    localStorage.setItem("likedPosts", JSON.stringify(updatedLikes));
  };

  return (
    <div
      className="overflow-hidden aspect-square relative cursor-pointer z-40"
      onClick={() => onClick?.(post)}
    >
      {/* 投稿画像 */}
      {post.image && (
        <img
          src={post.image}
          alt={post.caption}
          className="w-full h-full object-cover"
        />
      )}

      {/* ❤️ いいねボタン（左下） */}
      <button
        onClick={toggleLike}
        className="absolute bottom-2 left-2 p-1 bg-white/80 rounded-full shadow hover:bg-white transition"
      >
        <Heart
          className={`w-5 h-5 transition-colors ${
            isLiked ? "fill-pink-500 text-pink-500" : "text-gray-500"
          }`}
        />
      </button>

      {/* ⋮ 三点メニュー（右上） */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((prev) => !prev);
        }}
        className="absolute top-2 right-2 p-1 bg-white rounded-full shadow hover:bg-gray-100 z-30"
      >
        <MoreVertical className="w-5 h-5" />
      </button>

      {/* メニュー内容 */}
      {menuOpen && (
        <div
          className="absolute top-10 right-2 bg-white border rounded shadow-md z-20"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => router.push(`/edit/${post.id}`)}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            編集
          </button>
          <button
            onClick={() => {
              const saved = localStorage.getItem("posts");
              if (saved) {
                const posts: Post[] = JSON.parse(saved);
                const updated = posts.filter((p) => p.id !== post.id);
                localStorage.setItem("posts", JSON.stringify(updated));
                location.reload();
              }
            }}
            className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
          >
            削除
          </button>
        </div>
      )}
    </div>
  );
}
