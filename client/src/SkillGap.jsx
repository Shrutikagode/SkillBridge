import "./SkillGap.css";

function SkillGap({
  selectedCareer,
  selectedSkills = [],
  onContinue
}) {
  const careerRequiredSkills = {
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

    "devops": [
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

    // Old ID kept for compatibility
    "software-developer": [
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

  const requiredSkills =
    careerRequiredSkills[selectedCareer] || [];

  const careerName =
    careerNames[selectedCareer] || "Your Career";

  const missingSkills = requiredSkills.filter(
    (skill) => !selectedSkills.includes(skill)
  );

  return (
    <div className="gap-page">

      {/* Header */}

      <h1>Your Skill Gap 🎯</h1>

      <p className="gap-subtitle">
        Let's see what skills you need to learn for your career.
      </p>

      <div className="career-gap-name">
        Career: <strong>{careerName}</strong>
      </div>

      {/* Skills Already Have */}

      <div className="gap-box">

        <h2>Skills You Already Have ✅</h2>

        <div className="skill-list">

          {selectedSkills.length > 0 ? (
            selectedSkills.map((skill) => (
              <div
                className="skill-have"
                key={skill}
              >
                ✓ {skill}
              </div>
            ))
          ) : (
            <p className="no-skills">
              You haven't selected any skills yet.
            </p>
          )}

        </div>

      </div>

      {/* Skills Need To Learn */}

      <div className="gap-box">

        <h2>Skills You Need to Learn 📚</h2>

        <div className="skill-list">

          {missingSkills.length > 0 ? (
            missingSkills.map((skill) => (
              <div
                className="skill-missing"
                key={skill}
              >
                + {skill}
              </div>
            ))
          ) : (
            <p className="no-skills">
              🎉 You already have all the required skills!
            </p>
          )}

        </div>

      </div>

      {/* Summary */}

      <div className="gap-summary">

        <h2>
          {missingSkills.length} Skills Remaining 🚀
        </h2>

        <p>
          Learn these skills to move closer to your dream career.
        </p>

      </div>

      {/* Roadmap Button */}

      <button
        className="roadmap-btn"
        onClick={onContinue}
      >
        View Learning Roadmap →
      </button>

    </div>
  );
}

export default SkillGap;