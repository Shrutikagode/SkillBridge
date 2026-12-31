import { useState } from "react";
import "./Career.css";

function Career({ onContinue }) {
  const [selectedCareer, setSelectedCareer] = useState("");

  const careers = [
    {
      id: "cyber-security",
      icon: "🔐",
      title: "Cyber Security",
      description:
        "Protect systems, networks and data from cyber threats and security attacks.",
      skills: "Networking • Linux • Security • Ethical Hacking",
    },

    {
      id: "networking",
      icon: "🌐",
      title: "Networking",
      description:
        "Build, manage and troubleshoot computer networks and communication systems.",
      skills: "TCP/IP • Routing • Switching • Linux",
    },

    {
      id: "data-science",
      icon: "🔬",
      title: "Data Science",
      description:
        "Use data, statistics and machine learning to discover insights and solve problems.",
      skills: "Python • Statistics • SQL • Pandas • ML",
    },

    {
      id: "ai-ml",
      icon: "🤖",
      title: "AI / Machine Learning",
      description:
        "Build intelligent systems using machine learning, artificial intelligence and data.",
      skills: "Python • NumPy • ML • Deep Learning",
    },

    {
      id: "ui-ux",
      icon: "🎨",
      title: "UI / UX Design",
      description:
        "Design user-friendly interfaces and create better digital experiences.",
      skills: "Figma • UX Research • Wireframing • Prototyping",
    },

    {
      id: "digital-marketing",
      icon: "📱",
      title: "Digital Marketing",
      description:
        "Promote products and brands using digital platforms, content and online marketing.",
      skills: "SEO • Social Media • Google Ads • Analytics",
    },

    {
      id: "devops",
      icon: "⚙️",
      title: "DevOps",
      description:
        "Automate development and deployment processes and manage modern software infrastructure.",
      skills: "Linux • Git • Docker • CI/CD • Kubernetes",
    },

    {
      id: "cloud",
      icon: "☁️",
      title: "Cloud",
      description:
        "Work with cloud platforms, infrastructure and scalable cloud technologies.",
      skills: "Linux • Networking • AWS/Azure • Docker",
    },

    {
      id: "software-development",
      icon: "💻",
      title: "Software Development",
      description:
        "Build applications, write code and develop software solutions for real-world problems.",
      skills: "HTML/CSS • JavaScript • React • Git",
    },

    {
      id: "data-analytics",
      icon: "📊",
      title: "Data Analytics",
      description:
        "Analyze data, create dashboards and find insights to support business decisions.",
      skills: "Excel • SQL • Power BI • Python • Statistics",
    },

    {
      id: "qa-testing",
      icon: "🧪",
      title: "QA / Testing",
      description:
        "Test software applications, find bugs and ensure software quality and reliability.",
      skills: "Manual Testing • SQL • API • Selenium",
    },
  ];

  const handleContinue = () => {
    if (!selectedCareer) {
      alert("Please select a career first! 😊");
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
        selectedSkills: user.selectedSkills || [],
      };

      localStorage.setItem(
        "skillbridgeUser",
        JSON.stringify(updatedUser)
      );

      onContinue(selectedCareer);
    } catch (error) {
      console.log("Career save error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="career-page">

      <div className="career-header">
        <h1>🎯 Choose Your Career</h1>

        <p>
          Select the career path you want to build your future in.
        </p>
      </div>

      <div className="career-container">

        {careers.map((career) => (
          <div
            key={career.id}
            className={`career-card ${
              selectedCareer === career.id ? "selected" : ""
            }`}
            onClick={() => setSelectedCareer(career.id)}
          >

            <div className="career-icon">
              {career.icon}
            </div>

            <h2>{career.title}</h2>

            <p>{career.description}</p>

            <div className="career-skills">
              {career.skills}
            </div>

            <div className="select-indicator">
              {selectedCareer === career.id
                ? "✓ Selected"
                : "Select"}
            </div>

          </div>
        ))}

      </div>

      <button
        className="career-continue-btn"
        onClick={handleContinue}
      >
        Continue →
      </button>

    </div>
  );
}

export default Career;