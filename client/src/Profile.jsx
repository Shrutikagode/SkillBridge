import { useEffect, useState } from "react";
import "./Profile.css";

function Profile({
  selectedCareer,
  selectedSkills = [],
  onBack,
  onLogout,
}) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("skillbridgeUser");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.log("Profile error:", error);
        setUser(null);
      }
    }
  }, []);

  const career =
    user?.selectedCareer ||
    selectedCareer ||
    "Not selected";

  const skills =
    user?.selectedSkills ||
    selectedSkills ||
    [];

  // ================= CAREER NAMES =================

  const careerNames = {
    "cyber-security": "Cyber Security",

    "networking": "Networking",

    "data-science": "Data Science",

    "ai-ml": "AI / Machine Learning",

    "ui-ux": "UI / UX Design",

    "digital-marketing": "Digital Marketing",

    "devops": "DevOps",

    "cloud": "Cloud",

    "software-development": "Software Development",

    // Old ID support
    "software-developer": "Software Development",

    "data-analytics": "Data Analytics",

    "qa-testing": "QA / Testing",
  };

  // ================= CAREER ICONS =================

  const careerIcons = {
    "cyber-security": "🔐",
    networking: "🌐",
    "data-science": "🔬",
    "ai-ml": "🤖",
    "ui-ux": "🎨",
    "digital-marketing": "📱",
    devops: "⚙️",
    cloud: "☁️",
    "software-development": "💻",
    "software-developer": "💻",
    "data-analytics": "📊",
    "qa-testing": "🧪",
  };

  const careerName =
    careerNames[career] || career;

  const careerIcon =
    careerIcons[career] || "🎯";

  // ================= LOGOUT =================

  const handleLogout = () => {
    localStorage.removeItem("skillbridgeUser");

    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className="profile-page">

      <div className="profile-card">

        {/* PROFILE ICON */}

        <div className="profile-icon">
          👤
        </div>

        <h1>My Profile</h1>

        <p className="profile-subtitle">
          Your SkillBridge career profile 🚀
        </p>

        {/* USER INFORMATION */}

        <div className="profile-info">

          <div className="profile-row">
            <strong>Name:</strong>

            <span>
              {user?.name || "User"}
            </span>
          </div>

          <div className="profile-row">
            <strong>Email:</strong>

            <span>
              {user?.email || "Not available"}
            </span>
          </div>

          <div className="profile-row">
            <strong>Career:</strong>

            <span>
              {careerIcon} {careerName}
            </span>
          </div>

          <div className="profile-row">
            <strong>Skills:</strong>

            <span>
              {skills.length > 0
                ? `${skills.length} skill(s) selected`
                : "No skills selected"}
            </span>
          </div>

        </div>

        {/* SELECTED SKILLS */}

        {skills.length > 0 && (

          <div className="profile-skills">

            <h3>Your Skills</h3>

            <div className="skills-list">

              {skills.map((skill) => (

                <span
                  key={skill}
                  className="skill-tag"
                >
                  ✓ {skill}
                </span>

              ))}

            </div>

          </div>

        )}

        {/* BUTTONS */}

        <div className="profile-buttons">

          <button
            className="profile-back-btn"
            onClick={onBack}
          >
            ← Back to Dashboard
          </button>

          <button
            className="profile-logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Profile;