import React from "react";

function Courses() {
  const courses = [
    { title: "React Basics", level: "Beginner" },
    { title: "Advanced JavaScript", level: "Intermediate" },
    { title: "UI/UX Design", level: "Beginner" },
  ];

  return (
    <section className="max-w-6xl mx-auto mt-12 px-6">
      <h2 className="text-4xl font-bold text-purple-600 text-center mb-8">Our Popular Courses</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-purple-200 via-pink-200 to-yellow-200 shadow-lg p-6 rounded-3xl text-center hover:shadow-xl transition"
          >
            <h3 className="text-2xl font-semibold mb-2">{course.title}</h3>
            <p className="text-gray-700 mb-4">{course.level} Level</p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700">
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
