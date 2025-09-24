import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/post";
import { NextResponse } from "next/server";

export const GET = async (
  _: Request,
  { params }: { params: { id: string } }
) => {
  await connectDB();
  const post = await Post.findById(params.id);
  if (!post) {
    return new Response("Post not found", { status: 404 });
  }
  return NextResponse.json(post);
};

export const DELETE = async (
  _: Request,
  { params }: { params: { id: string } }
) => {
  await connectDB();
  const { id } = await params;
  const post = await Post.findByIdAndDelete(id);
  if (!post) {
    return new Response("Post not found", { status: 404 });
  }
  return NextResponse.json({ message: "Post deleted successfully!" });
};
