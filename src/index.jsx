import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";

function ProfileDashboard() {
  const [darkMode, setDarkMode] = useState(false);

  const profiles = [
    { name: "Alice", role: "Frontend Dev", img: "https://i.pravatar.cc/150?img=1" },
    { name: "Bob", role: "Backend Dev", img: "https://i.pravatar.cc/150?img=2" },
    { name: "Eve", role: "Designer", img: "https://i.pravatar.cc/150?img=3" },
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map(({ name, role, img }) => (
            <ProfileCard key={name} name={name} role={role} img={img} />
          ))}
        </main>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ProfileDashboard />);
