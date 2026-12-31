import { useState } from "react";
import "./Skills.css";

function Skills({ selectedCareer, onContinue }) {
  const [selectedSkills, setSelectedSkills] = useState([]);

  const careerSkills = {
    "cyber-security": [
      "Networking",
      "Linux",
      "Cyber Security Fundamentals",
      "Ethical Hacking",
      "Cryptography"
    ],

    networking: [
      "Networking Basics",
      "TCP/IP",
      "Routing",
      "Switching",
      "Linux"
    ],

    "data-science": [
      "Python",
      "Statistics",
      "SQL",
      "Pandas",
      "Machine Learning"
    ],

    "ai-ml": [
      "Python",
      "Statistics",
      "NumPy",
      "Machine Learning",
      "Deep Learning"
    ],

    "ui-ux": [
      "Figma",
      "UX Research",
      "Wireframing",
      "Prototyping",
      "UI Design"
    ],

    "digital-marketing": [
      "SEO",
      "Social Media Marketing",
      "Google Ads",
      "Content Marketing",
      "Analytics"
    ],

    devops: [
      "Linux",
      "Git",
      "Docker",
      "CI/CD",
      "Kubernetes"
    ],

    cloud: [
      "Linux",
      "Networking",
      "AWS",
      "Azure",
      "Docker"
    ],

    "software-development": [
      "HTML/CSS",
      "JavaScript",
      "React",
      "Git",
      "Programming"
    ],

    "data-analytics": [
      "Excel",
      "SQL",
      "Power BI",
      "Python",
      "Statistics"
    ],

    "qa-testing": [
      "Manual Testing",
      "SQL",
      "API Testing",
      "Selenium",
      "Automation"
    ]
  };

  const skills = careerSkills[selectedCareer] || [];

  const careerNames = {
    "cyber-security": "Cyber Security",
    networking: "Networking",
    "data-science": "Data Science",
    "ai-ml": "AI / Machine Learning",
    "ui-ux": "UI / UX Design",
    "digital-marketing": "Digital Marketing",
    devops: "DevOps",
    cloud: "Cloud",
    "software-development": "Software Development",
    "software-developer": "Software Development",
    "data-analytics": "Data Analytics",
    "qa-testing": "QA / Testing"
  };

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(
        selectedSkills.filter((item) => item !== skill)
      );
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleContinue = () => {
    if (selectedSkills.length === 0) {
      alert("Please select at least one skill! 😊");
      return;
    }

    const savedUser = localStorage.getItem("skillbridgeUser");

    if (!savedUser) {
      alert("Please login first.");
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      const updatedUser = {
        ...user,
        selectedCareer: selectedCareer,
        selectedSkills: selectedSkills
      };

      localStorage.setItem(
        "skillbridgeUser",
        JSON.stringify(updatedUser)
      );

      onContinue(selectedSkills);
    } catch (error) {
      console.log("Skills save error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="skills-page">

      <div className="skills-header">

        <h1>🛠️ Select Your Skills</h1>

        <p>
          Tell us which skills you already have.
        </p>

        <div className="selected-career">
          Career:{" "}
          <strong>
            {careerNames[selectedCareer] || "Career"}
          </strong>
        </div>

      </div>

      <div className="skills-container">

        {skills.map((skill) => (

          <div
            key={skill}
            className={`skill-card ${
              selectedSkills.includes(skill)
                ? "selected"
                : ""
            }`}
            onClick={() => toggleSkill(skill)}
          >

            <div className="skill-checkbox">
              {selectedSkills.includes(skill) ? "✓" : ""}
            </div>

            <h2>{skill}</h2>

            <p>
              {selectedSkills.includes(skill)
                ? "You have this skill"
                : "Click to select"}
            </p>

          </div>

        ))}

      </div>

      <button
        className="skills-continue-btn"
        onClick={handleContinue}
      >
        Continue →
      </button>

    </div>
  );
}

export default Skills;