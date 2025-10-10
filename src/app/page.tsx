"use client";

import { PostList } from "@/components/PostList";
import { Post } from "@/types/post";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function HomePage() {
  return (
    <div className="">
      <PostList />
    </div>
  );
}
