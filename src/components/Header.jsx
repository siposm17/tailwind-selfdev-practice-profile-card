// src/components/Header.jsx
import React from "react";
import DarkModeToggle from "./DarkModeToogle";

export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className="flex justify-between items-center p-4 bg-brandBlue dark:bg-gray-800 shadow-md">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white">Team Profiles</h1>
      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
    </header>
  );
}
