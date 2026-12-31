import "./Roadmap.css";

function Roadmap({
  selectedCareer,
  selectedSkills = [],
  onContinue
}) {
  const careerRoadmaps = {
    "cyber-security": [
      {
        title: "Networking",
        description:
          "Learn TCP/IP, DNS, HTTP, ports and basic network security.",
        link: "https://www.youtube.com/results?search_query=networking+for+cyber+security"
      },
      {
        title: "Linux",
        description:
          "Learn Linux commands, file systems, permissions and processes.",
        link: "https://www.youtube.com/results?search_query=linux+for+cyber+security"
      },
      {
        title: "Cyber Security Fundamentals",
        description:
          "Learn threats, vulnerabilities, authentication and security principles.",
        link: "https://www.youtube.com/results?search_query=cyber+security+fundamentals+for+beginners"
      },
      {
        title: "Ethical Hacking",
        description:
          "Learn ethical hacking concepts, reconnaissance and security testing.",
        link: "https://www.youtube.com/results?search_query=ethical+hacking+for+beginners"
      },
      {
        title: "Cryptography",
        description:
          "Learn encryption, hashing, keys and basic cryptography concepts.",
        link: "https://www.youtube.com/results?search_query=cryptography+for+beginners"
      }
    ],

    networking: [
      {
        title: "Networking Basics",
        description:
          "Learn network types, devices, protocols and network fundamentals.",
        link: "https://www.youtube.com/results?search_query=computer+networking+basics"
      },
      {
        title: "TCP/IP",
        description:
          "Understand TCP/IP layers, IP addresses, ports and protocols.",
        link: "https://www.youtube.com/results?search_query=tcp+ip+for+beginners"
      },
      {
        title: "Routing",
        description:
          "Learn routing concepts, routing tables and basic routing protocols.",
        link: "https://www.youtube.com/results?search_query=routing+for+beginners"
      },
      {
        title: "Switching",
        description:
          "Learn switches, VLANs, MAC addresses and switching concepts.",
        link: "https://www.youtube.com/results?search_query=switching+networking+for+beginners"
      },
      {
        title: "Linux",
        description:
          "Learn Linux commands and system administration fundamentals.",
        link: "https://www.youtube.com/results?search_query=linux+for+beginners"
      }
    ],

    "data-science": [
      {
        title: "Python",
        description:
          "Learn Python programming, functions, data structures and libraries.",
        link: "https://www.youtube.com/results?search_query=python+for+data+science"
      },
      {
        title: "Statistics",
        description:
          "Learn probability, distributions, correlation and statistical concepts.",
        link: "https://www.youtube.com/results?search_query=statistics+for+data+science"
      },
      {
        title: "SQL",
        description:
          "Learn queries, joins, aggregation and working with databases.",
        link: "https://www.youtube.com/results?search_query=sql+for+data+science"
      },
      {
        title: "Pandas",
        description:
          "Learn data cleaning, manipulation and analysis using Pandas.",
        link: "https://www.youtube.com/results?search_query=pandas+for+data+science"
      },
      {
        title: "Machine Learning",
        description:
          "Learn supervised and unsupervised machine learning fundamentals.",
        link: "https://www.youtube.com/results?search_query=machine+learning+for+beginners"
      }
    ],

    "ai-ml": [
      {
        title: "Python",
        description:
          "Learn Python programming required for AI and machine learning.",
        link: "https://www.youtube.com/results?search_query=python+for+machine+learning"
      },
      {
        title: "Statistics",
        description:
          "Learn probability, statistics and mathematical concepts for ML.",
        link: "https://www.youtube.com/results?search_query=statistics+for+machine+learning"
      },
      {
        title: "NumPy",
        description:
          "Learn numerical computing and array operations using NumPy.",
        link: "https://www.youtube.com/results?search_query=numpy+for+beginners"
      },
      {
        title: "Machine Learning",
        description:
          "Learn regression, classification, clustering and model evaluation.",
        link: "https://www.youtube.com/results?search_query=machine+learning+course+for+beginners"
      },
      {
        title: "Deep Learning",
        description:
          "Learn neural networks and deep learning fundamentals.",
        link: "https://www.youtube.com/results?search_query=deep+learning+for+beginners"
      }
    ],

    "ui-ux": [
      {
        title: "Figma",
        description:
          "Learn Figma tools, components, layouts and design systems.",
        link: "https://www.youtube.com/results?search_query=figma+for+beginners"
      },
      {
        title: "UX Research",
        description:
          "Learn user research, interviews, personas and user needs.",
        link: "https://www.youtube.com/results?search_query=ux+research+for+beginners"
      },
      {
        title: "Wireframing",
        description:
          "Learn how to create wireframes and structure digital products.",
        link: "https://www.youtube.com/results?search_query=wireframing+for+beginners"
      },
      {
        title: "Prototyping",
        description:
          "Learn interactive prototypes and user flow design.",
        link: "https://www.youtube.com/results?search_query=figma+prototyping+for+beginners"
      },
      {
        title: "UI Design",
        description:
          "Learn visual hierarchy, typography, colors and interface design.",
        link: "https://www.youtube.com/results?search_query=ui+design+for+beginners"
      }
    ],

    "digital-marketing": [
      {
        title: "SEO",
        description:
          "Learn search engine optimization, keywords and on-page SEO.",
        link: "https://www.youtube.com/results?search_query=seo+for+beginners"
      },
      {
        title: "Social Media Marketing",
        description:
          "Learn social media strategy, content and audience engagement.",
        link: "https://www.youtube.com/results?search_query=social+media+marketing+for+beginners"
      },
      {
        title: "Google Ads",
        description:
          "Learn paid advertising, campaigns, keywords and ad optimization.",
        link: "https://www.youtube.com/results?search_query=google+ads+for+beginners"
      },
      {
        title: "Content Marketing",
        description:
          "Learn content strategy, content creation and audience targeting.",
        link: "https://www.youtube.com/results?search_query=content+marketing+for+beginners"
      },
      {
        title: "Analytics",
        description:
          "Learn website analytics, traffic analysis and marketing metrics.",
        link: "https://www.youtube.com/results?search_query=google+analytics+for+beginners"
      }
    ],

    devops: [
      {
        title: "Linux",
        description:
          "Learn Linux commands, processes, permissions and system administration.",
        link: "https://www.youtube.com/results?search_query=linux+for+devops"
      },
      {
        title: "Git",
        description:
          "Learn Git, GitHub, branching and version control.",
        link: "https://www.youtube.com/results?search_query=git+github+for+beginners"
      },
      {
        title: "Docker",
        description:
          "Learn containers, images, Dockerfiles and container management.",
        link: "https://www.youtube.com/results?search_query=docker+for+beginners"
      },
      {
        title: "CI/CD",
        description:
          "Learn continuous integration, deployment and automation pipelines.",
        link: "https://www.youtube.com/results?search_query=ci+cd+for+beginners"
      },
      {
        title: "Kubernetes",
        description:
          "Learn container orchestration, pods, services and deployments.",
        link: "https://www.youtube.com/results?search_query=kubernetes+for+beginners"
      }
    ],

    cloud: [
      {
        title: "Linux",
        description:
          "Learn Linux commands and operating system fundamentals.",
        link: "https://www.youtube.com/results?search_query=linux+for+beginners"
      },
      {
        title: "Networking",
        description:
          "Learn TCP/IP, DNS, HTTP and cloud networking fundamentals.",
        link: "https://www.youtube.com/results?search_query=cloud+networking+for+beginners"
      },
      {
        title: "AWS",
        description:
          "Learn AWS services, EC2, S3 and basic cloud architecture.",
        link: "https://www.youtube.com/results?search_query=aws+cloud+for+beginners"
      },
      {
        title: "Azure",
        description:
          "Learn Azure services and Microsoft cloud fundamentals.",
        link: "https://www.youtube.com/results?search_query=microsoft+azure+for+beginners"
      },
      {
        title: "Docker",
        description:
          "Learn containers and deploying applications using Docker.",
        link: "https://www.youtube.com/results?search_query=docker+for+beginners"
      }
    ],

    "software-development": [
      {
        title: "HTML/CSS",
        description:
          "Learn website structure, styling and responsive design.",
        link: "https://www.youtube.com/results?search_query=html+css+for+beginners"
      },
      {
        title: "JavaScript",
        description:
          "Learn JavaScript fundamentals, functions and programming concepts.",
        link: "https://www.youtube.com/results?search_query=javascript+for+beginners"
      },
      {
        title: "React",
        description:
          "Learn React components, props, state and hooks.",
        link: "https://www.youtube.com/results?search_query=react+js+for+beginners"
      },
      {
        title: "Git",
        description:
          "Learn Git and GitHub for source control and collaboration.",
        link: "https://www.youtube.com/results?search_query=git+github+for+beginners"
      },
      {
        title: "Programming",
        description:
          "Improve programming logic, problem solving and coding skills.",
        link: "https://www.youtube.com/results?search_query=programming+fundamentals"
      }
    ],

    // Old ID kept for compatibility
    "software-developer": [
      {
        title: "HTML/CSS",
        description:
          "Learn website structure, styling and responsive design.",
        link: "https://www.youtube.com/results?search_query=html+css+for+beginners"
      },
      {
        title: "JavaScript",
        description:
          "Learn JavaScript fundamentals and programming concepts.",
        link: "https://www.youtube.com/results?search_query=javascript+for+beginners"
      },
      {
        title: "React",
        description:
          "Learn React components, props, state and hooks.",
        link: "https://www.youtube.com/results?search_query=react+js+for+beginners"
      },
      {
        title: "Git",
        description:
          "Learn Git and GitHub for version control.",
        link: "https://www.youtube.com/results?search_query=git+github+for+beginners"
      },
      {
        title: "Programming",
        description:
          "Improve programming and problem-solving skills.",
        link: "https://www.youtube.com/results?search_query=programming+fundamentals"
      }
    ],

    "data-analytics": [
      {
        title: "Excel",
        description:
          "Learn Excel, formulas, Pivot Tables and XLOOKUP.",
        link: "https://www.youtube.com/results?search_query=excel+for+data+analysis"
      },
      {
        title: "SQL",
        description:
          "Learn SQL queries, joins, filtering and databases.",
        link: "https://www.youtube.com/results?search_query=sql+for+data+analysis"
      },
      {
        title: "Power BI",
        description:
          "Learn dashboards, data visualization and reporting.",
        link: "https://www.youtube.com/results?search_query=power+bi+for+beginners"
      },
      {
        title: "Python",
        description:
          "Learn Python basics and Python libraries for data analysis.",
        link: "https://www.youtube.com/results?search_query=python+for+data+analysis"
      },
      {
        title: "Statistics",
        description:
          "Learn statistics required for data analysis.",
        link: "https://www.youtube.com/results?search_query=statistics+for+data+analysis"
      }
    ],

    "qa-testing": [
      {
        title: "Manual Testing",
        description:
          "Learn testing concepts, test cases and bug reporting.",
        link: "https://www.youtube.com/results?search_query=manual+testing+for+beginners"
      },
      {
        title: "SQL",
        description:
          "Learn SQL for database testing and validation.",
        link: "https://www.youtube.com/results?search_query=sql+for+testing"
      },
      {
        title: "API Testing",
        description:
          "Learn API testing and Postman.",
        link: "https://www.youtube.com/results?search_query=api+testing+postman"
      },
      {
        title: "Selenium",
        description:
          "Learn Selenium browser automation.",
        link: "https://www.youtube.com/results?search_query=selenium+for+beginners"
      },
      {
        title: "Automation",
        description:
          "Learn automation testing concepts and frameworks.",
        link: "https://www.youtube.com/results?search_query=automation+testing+for+beginners"
      }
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

  const allRoadmap = careerRoadmaps[selectedCareer] || [];

  // Only show skills that the user still needs to learn
  const roadmap = allRoadmap.filter(
    (item) => !selectedSkills.includes(item.title)
  );

  const careerName =
    careerNames[selectedCareer] || "Your Career";

  return (
    <div className="roadmap-page">

      <h1>📚 Your Learning Roadmap</h1>

      <p className="roadmap-subtitle">
        Personalized learning path for your career 🚀
      </p>

      <div className="career-name">
        Career: <strong>{careerName}</strong>
      </div>

      {roadmap.length > 0 ? (

        <div className="roadmap-container">

          {roadmap.map((item, index) => (

            <div
              className="roadmap-item"
              key={item.title}
            >

              <div className="roadmap-number">
                {index + 1}
              </div>

              <div className="roadmap-content">

                <h2>{item.title}</h2>

                <p>{item.description}</p>

                <button
                  onClick={() =>
                    window.open(item.link, "_blank")
                  }
                >
                  ▶ Start Learning
                </button>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="career-name">
          🎉 You already have all the required skills!
        </div>

      )}

      <button
        className="dashboard-btn"
        onClick={onContinue}
      >
        Go To Dashboard →
      </button>

    </div>
  );
}

export default Roadmap;