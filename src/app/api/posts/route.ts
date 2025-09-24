import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/post";
import { NextResponse } from "next/server";

export const GET = async () => {
  await connectDB();
  const posts = await Post.find().lean();
  return NextResponse.json(posts);
};
