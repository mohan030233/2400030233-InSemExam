import React from "react";

function Contact() {
  return (
    <section className="max-w-lg mx-auto mt-12 bg-gradient-to-br from-purple-200 via-pink-200 to-yellow-200 shadow-lg p-8 rounded-3xl">
      <h2 className="text-4xl font-bold text-purple-600 mb-6 text-center">Contact Us</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded-lg focus:outline-purple-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded-lg focus:outline-purple-500"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded-lg focus:outline-purple-500"
          rows="4"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded-full hover:bg-purple-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
