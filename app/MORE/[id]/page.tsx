// app/more/[id]/page.tsx
import { notFound } from 'next/navigation'; // 👈 1. Add this import at the top! 🌟

export default async function PostPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await response.json();

  // 2. If there is no title, trigger the Next.js notFound function! 🚨
  if (!post.title) {
    notFound(); 
  }

  return (
    <main className="max-w-2xl mx-auto p-10 mt-10 bg-white shadow-lg rounded-xl">
      <h1 className="text-4xl font-bold mb-6 text-blue-600">{post.title} 📝</h1>
      <p className="text-lg text-gray-700 leading-relaxed">{post.body} 📖</p>
    </main>
  );
}