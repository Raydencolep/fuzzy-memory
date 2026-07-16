// app/more/not-found.tsx
import React from "react";

export default function notFound() {
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="text-center text-3xl font-bold text-red-500 bg-red-100 p-6 rounded-lg shadow-md">
        Oops! Post not found! 😭🔍
      </h1>
    </div>
  );
}