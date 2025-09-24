import mongoose from "mongoose";

const mongodb_uri = process.env.MONGODB_URI as string;

if (!mongodb_uri) {
  throw new Error("Mongodb uri string missing! please define the mongodb uri");
}

let cached = (global as any).mongose || { conn: null, promise: null };

export const connectDB = async () => {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongodb_uri, {
        bufferCommands: false,
      })
      .then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  (global as any).mongoose = cached;
  return cached.conn;
};
