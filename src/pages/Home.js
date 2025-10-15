import React from "react";

function Home() {
  return (
    <section className="text-center py-16 px-6 bg-white rounded-3xl shadow-lg max-w-4xl mx-auto mt-8">
      <h2 className="text-5xl font-bold text-purple-600 mb-4">Welcome to EduPortal</h2>
      <p className="text-lg text-gray-700 mb-6">
        Explore courses, learn new skills, and connect with experts around the world.
      </p>
      <div className="h-64 w-full bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 rounded-xl shadow-inner flex items-center justify-center text-white font-bold text-2xl">
        Hero Section
      </div>
      <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700">
        Explore Courses
      </button>
    </section>
  );
}

export default Home;
