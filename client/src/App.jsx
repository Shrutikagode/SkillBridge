import { useState } from "react";
import "./App.css";

import Home from "./Home";
import Career from "./Career";
import Skills from "./Skills";
import SkillGap from "./SkillGap";
import Roadmap from "./Roadmap";
import Dashboard from "./Dashboard";

import Login from "./Login";
import Signup from "./SignupPage";
import Profile from "./Profile";

function App() {
  const [page, setPage] = useState("home");

  const [selectedCareer, setSelectedCareer] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ==================== LOGOUT ====================

  const handleLogout = () => {
    localStorage.removeItem("skillbridgeUser");

    setIsLoggedIn(false);
    setSelectedCareer("");
    setSelectedSkills([]);
    setPage("home");
  };

  // ==================== LOGIN ====================

  if (page === "login") {
    return (
      <Login
        onLogin={() => {
          setIsLoggedIn(true);
          setPage("career");
        }}
        onSignup={() => setPage("signup")}
      />
    );
  }

  // ==================== SIGNUP ====================

  if (page === "signup") {
    return (
      <Signup
        onSignup={() => setPage("login")}
        onLogin={() => setPage("login")}
      />
    );
  }

  // ==================== CAREER ====================

  if (page === "career") {
    return (
      <Career
        onContinue={(career) => {
          setSelectedCareer(career);
          setPage("skills");
        }}
      />
    );
  }

  // ==================== SKILLS ====================

  if (page === "skills") {
    return (
      <Skills
        selectedCareer={selectedCareer}
        onContinue={(skills) => {
          setSelectedSkills(skills);
          setPage("gap");
        }}
      />
    );
  }

  // ==================== SKILL GAP ====================

  if (page === "gap") {
    return (
      <SkillGap
        selectedCareer={selectedCareer}
        selectedSkills={selectedSkills}
        onContinue={() => setPage("roadmap")}
      />
    );
  }

  // ==================== ROADMAP ====================

  if (page === "roadmap") {
    return (
      <Roadmap
        selectedCareer={selectedCareer}
        selectedSkills={selectedSkills}
        onContinue={() => setPage("dashboard")}
      />
    );
  }

  // ==================== PROFILE ====================

  if (page === "profile") {
    return (
      <Profile
        selectedCareer={selectedCareer}
        selectedSkills={selectedSkills}
        onBack={() => setPage("dashboard")}
        onLogout={handleLogout}
      />
    );
  }

  // ==================== DASHBOARD ====================

  if (page === "dashboard") {
    return (
      <Dashboard
        selectedCareer={selectedCareer}
        selectedSkills={selectedSkills}
        onProfile={() => setPage("profile")}
        onLogout={handleLogout}
      />
    );
  }

  // ==================== HOME ====================

  return (
    <Home
      onGetStarted={() => {
        if (isLoggedIn) {
          setPage("career");
        } else {
          setPage("login");
        }
      }}
      onLogin={() => setPage("login")}
    />
  );
}

export default App;