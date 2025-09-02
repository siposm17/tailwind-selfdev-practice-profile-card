// src/components/ProfileCard.jsx
import React from "react";

export default function ProfileCard({ name, role, img }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow p-4 flex flex-col items-center">
      <img src={img} alt={name} className="w-24 h-24 rounded-full mb-4" />
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{name}</h2>
      <p className="text-gray-600 dark:text-gray-300">{role}</p>
      <button className="mt-4 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 focus:ring-2 focus:ring-green-400 focus:outline-none">
        Message
      </button>
      <form action="#">
        <input type="text" />
      </form>
    </div>
  );
}
