import React from "react";
import Footer from "../Components/Footer";

const blogPosts = [
  {
    id: 1,
    image: "/Images/18.jpg", // or use a local file
    category: "General",
    title: "Mastering the First Impression: Your intriguing post title goes here",
    author: "admin",
    date: "September 21, 2025",
    excerpt: "Engaging Introductions: Capturing Your Audience’s Interest The initial impression your blog post makes is crucial, and that’s where your introduction [...]",
  },
  {
    id: 2,
    image: "/Images/17.jpg", // or local file
    category: "General",
    title: "The Art of Drawing Readers In: Your attractive post title goes here",
    author: "admin",
    date: "September 21, 2025",
    excerpt: "Engaging Introductions: Capturing Your Audience’s Interest The initial impression your blog post makes is crucial, and that’s where your introduction [...]",
  },
  {
    id: 3,
    image: "/Images/19.jpg", // or local file
    category: "General",
    title: "Crafting Captivating Headlines: Your awesome post title goes here",
    author: "admin",
    date: "September 21, 2025",
    excerpt: "Engaging Introductions: Capturing Your Audience’s Interest The initial impression your blog post makes is crucial, and that’s where your introduction [...]",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen">
      {/* Video Banner */}
      <div className="relative w-full h-100 md:h-170 flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
          src="/Images/Blog.mp4" 
        />
      </div>

      {/* Blog Cards Section */}
      <div className="max-w-7xl mx-auto py-14 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-blue-600 text-base font-medium mb-2">{post.category}</span>
                <h2 className="text-xl font-extrabold mb-1 text-gray-900 leading-tight">{post.title}</h2>
                <span className="text-blue-600 text-sm font-normal mb-4">
                  {post.author} / {post.date}
                </span>
                <p className="text-gray-700 text-base line-clamp-4">
                  {post.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Blog;
