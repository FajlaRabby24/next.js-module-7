import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/post";
import { NextResponse } from "next/server";

export const GET = async () => {
  await connectDB();
  const posts = await Post.find().lean();
  return NextResponse.json(posts);
};

export const POST = async (req: Request) => {
  await connectDB();
  const body = await req.json();
  const newPost = await Post.create(body);
  return NextResponse.json({
    message: "Post created successfully!",
    post: newPost,
  });
};
