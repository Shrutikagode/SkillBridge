import { useState } from "react";
import "./Dashboard.css";


function Dashboard({
  selectedCareer,
  selectedSkills = [],
  onLogout,
  onProfile,
}) {
  const user = JSON.parse(
    localStorage.getItem("skillbridgeUser")
  );

  const careerData = {

    // ================= CYBER SECURITY =================
    "cyber-security": {
      name: "Cyber Security",
      icon: "🔐",
      totalSkills: 5,

      jobs: [
        {
          title: "Cyber Security Analyst",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "Networking • Linux • Security",
          eligibility: "BCA / BSc / BTech freshers",
          salary: "₹3 - ₹6 LPA",
          description:
            "Monitor security systems, identify threats and support cybersecurity operations.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Cyber%20Security%20Analyst&location=Bengaluru",
        },
        {
          title: "SOC Analyst",
          company: "Security Team",
          location: "Pune",
          skill: "Networking • Linux • Security",
          eligibility: "Graduates with cybersecurity knowledge",
          salary: "₹3 - ₹6 LPA",
          description:
            "Monitor security alerts, investigate incidents and support security operations.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=SOC%20Analyst&location=Pune",
        },
        {
          title: "Security Support Engineer",
          company: "Technology Team",
          location: "Hyderabad",
          skill: "Linux • Networking • Cyber Security",
          eligibility: "BCA / BSc / BTech graduates",
          salary: "₹3.5 - ₹7 LPA",
          description:
            "Support security tools and troubleshoot basic security-related issues.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Security%20Support%20Engineer&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🌐",
          title: "Networking",
          description:
            "Learn TCP/IP, DNS, HTTP, ports and networking fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=networking+for+cyber+security",
        },
        {
          icon: "🐧",
          title: "Linux",
          description:
            "Learn Linux commands, permissions and system fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=linux+for+cyber+security",
        },
        {
          icon: "🔐",
          title: "Cyber Security Fundamentals",
          description:
            "Learn threats, vulnerabilities and security principles.",
          link:
            "https://www.youtube.com/results?search_query=cyber+security+fundamentals+for+beginners",
        },
        {
          icon: "🛡️",
          title: "Ethical Hacking",
          description:
            "Learn ethical hacking and security testing fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=ethical+hacking+for+beginners",
        },
      ],
    },

    // ================= NETWORKING =================
    networking: {
      name: "Networking",
      icon: "🌐",
      totalSkills: 5,

      jobs: [
        {
          title: "Network Support Engineer",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "Networking • TCP/IP • Linux",
          eligibility: "BCA / BSc / BTech freshers",
          salary: "₹3 - ₹5.5 LPA",
          description:
            "Troubleshoot network issues, monitor systems and support network infrastructure.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Network%20Support%20Engineer&location=Bengaluru",
        },
        {
          title: "Network Engineer",
          company: "IT Infrastructure Team",
          location: "Pune",
          skill: "Routing • Switching • TCP/IP",
          eligibility: "Graduates with networking knowledge",
          salary: "₹3 - ₹6 LPA",
          description:
            "Configure and troubleshoot network devices and communication systems.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Network%20Engineer&location=Pune",
        },
        {
          title: "Technical Support Engineer",
          company: "Technology Team",
          location: "Hyderabad",
          skill: "Networking • Linux • TCP/IP",
          eligibility: "BCA / BSc / BTech graduates",
          salary: "₹3 - ₹6 LPA",
          description:
            "Provide technical support and troubleshoot connectivity and system issues.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Technical%20Support%20Engineer&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🌐",
          title: "Networking Basics",
          description:
            "Learn network devices, protocols and networking fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=computer+networking+basics",
        },
        {
          icon: "🔗",
          title: "TCP/IP",
          description:
            "Learn IP addresses, ports, protocols and TCP/IP concepts.",
          link:
            "https://www.youtube.com/results?search_query=tcp+ip+for+beginners",
        },
        {
          icon: "🔀",
          title: "Routing",
          description:
            "Learn routing tables and basic routing concepts.",
          link:
            "https://www.youtube.com/results?search_query=routing+for+beginners",
        },
        {
          icon: "🐧",
          title: "Linux",
          description:
            "Learn Linux commands and system administration basics.",
          link:
            "https://www.youtube.com/results?search_query=linux+for+beginners",
        },
      ],
    },

    // ================= DATA SCIENCE =================
    "data-science": {
      name: "Data Science",
      icon: "🔬",
      totalSkills: 5,

      jobs: [
        {
          title: "Junior Data Scientist",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "Python • SQL • Statistics",
          eligibility: "BCA / BSc / BTech graduates",
          salary: "₹4 - ₹8 LPA",
          description:
            "Analyze datasets and support machine learning and data science projects.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Data%20Scientist&location=Bengaluru",
        },
        {
          title: "Data Science Intern",
          company: "Analytics Team",
          location: "Pune",
          skill: "Python • Pandas • Machine Learning",
          eligibility: "Graduates with data science knowledge",
          salary: "₹2 - ₹5 LPA",
          description:
            "Work with datasets, perform analysis and support machine learning tasks.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Data%20Science%20Intern&location=Pune",
        },
        {
          title: "Junior Data Analyst",
          company: "Data Team",
          location: "Hyderabad",
          skill: "Python • SQL • Statistics",
          eligibility: "Fresh graduates",
          salary: "₹3 - ₹6 LPA",
          description:
            "Analyze business datasets and generate useful insights.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Data%20Analyst&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🐍",
          title: "Python for Data Science",
          description:
            "Learn Python programming for data analysis.",
          link:
            "https://www.youtube.com/results?search_query=python+for+data+science",
        },
        {
          icon: "📊",
          title: "Statistics",
          description:
            "Learn statistics and probability for data science.",
          link:
            "https://www.youtube.com/results?search_query=statistics+for+data+science",
        },
        {
          icon: "🗄️",
          title: "SQL",
          description:
            "Learn SQL queries and database analysis.",
          link:
            "https://www.youtube.com/results?search_query=sql+for+data+science",
        },
        {
          icon: "🤖",
          title: "Machine Learning",
          description:
            "Learn machine learning fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=machine+learning+for+beginners",
        },
      ],
    },

    // ================= AI / ML =================
    "ai-ml": {
      name: "AI / Machine Learning",
      icon: "🤖",
      totalSkills: 5,

      jobs: [
        {
          title: "Machine Learning Intern",
          company: "AI Team",
          location: "Bengaluru",
          skill: "Python • ML • Statistics",
          eligibility: "Graduates with ML knowledge",
          salary: "₹2 - ₹5 LPA",
          description:
            "Support machine learning projects and data preparation tasks.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Machine%20Learning%20Intern&location=Bengaluru",
        },
        {
          title: "Junior ML Engineer",
          company: "Technology Team",
          location: "Pune",
          skill: "Python • Machine Learning • NumPy",
          eligibility: "BCA / BSc / BTech graduates",
          salary: "₹4 - ₹8 LPA",
          description:
            "Develop and test machine learning models.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Machine%20Learning%20Engineer&location=Pune",
        },
        {
          title: "AI Developer",
          company: "AI Solutions Team",
          location: "Hyderabad",
          skill: "Python • ML • Deep Learning",
          eligibility: "Graduates with AI/ML skills",
          salary: "₹4 - ₹8 LPA",
          description:
            "Work on AI applications and machine learning solutions.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=AI%20Developer&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🐍",
          title: "Python",
          description:
            "Learn Python programming for AI and ML.",
          link:
            "https://www.youtube.com/results?search_query=python+for+machine+learning",
        },
        {
          icon: "📈",
          title: "Statistics",
          description:
            "Learn probability and statistics for machine learning.",
          link:
            "https://www.youtube.com/results?search_query=statistics+for+machine+learning",
        },
        {
          icon: "🔢",
          title: "NumPy",
          description:
            "Learn numerical computing using NumPy.",
          link:
            "https://www.youtube.com/results?search_query=numpy+for+beginners",
        },
        {
          icon: "🧠",
          title: "Deep Learning",
          description:
            "Learn neural networks and deep learning basics.",
          link:
            "https://www.youtube.com/results?search_query=deep+learning+for+beginners",
        },
      ],
    },

    // ================= UI UX =================
    "ui-ux": {
      name: "UI / UX Design",
      icon: "🎨",
      totalSkills: 5,

      jobs: [
        {
          title: "Junior UI/UX Designer",
          company: "Design Team",
          location: "Bengaluru",
          skill: "Figma • UI Design • Wireframing",
          eligibility: "Graduates with design skills",
          salary: "₹3 - ₹6 LPA",
          description:
            "Design user interfaces, wireframes and digital experiences.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20UI%20UX%20Designer&location=Bengaluru",
        },
        {
          title: "UI Designer",
          company: "Product Team",
          location: "Pune",
          skill: "Figma • UI Design • Prototyping",
          eligibility: "Graduates with UI design knowledge",
          salary: "₹3 - ₹6 LPA",
          description:
            "Create visual designs and interactive prototypes.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=UI%20Designer&location=Pune",
        },
        {
          title: "UX Designer",
          company: "Experience Team",
          location: "Hyderabad",
          skill: "UX Research • Figma • Prototyping",
          eligibility: "Graduates with UX knowledge",
          salary: "₹3.5 - ₹7 LPA",
          description:
            "Research user needs and create user-friendly experiences.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=UX%20Designer&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🎨",
          title: "Figma",
          description:
            "Learn Figma tools, components and layouts.",
          link:
            "https://www.youtube.com/results?search_query=figma+for+beginners",
        },
        {
          icon: "🔎",
          title: "UX Research",
          description:
            "Learn user research and understanding user needs.",
          link:
            "https://www.youtube.com/results?search_query=ux+research+for+beginners",
        },
        {
          icon: "📐",
          title: "Wireframing",
          description:
            "Learn how to create wireframes and user flows.",
          link:
            "https://www.youtube.com/results?search_query=wireframing+for+beginners",
        },
        {
          icon: "🖥️",
          title: "UI Design",
          description:
            "Learn colors, typography and visual hierarchy.",
          link:
            "https://www.youtube.com/results?search_query=ui+design+for+beginners",
        },
      ],
    },

    // ================= DIGITAL MARKETING =================
    "digital-marketing": {
      name: "Digital Marketing",
      icon: "📱",
      totalSkills: 5,

      jobs: [
        {
          title: "Digital Marketing Executive",
          company: "Marketing Team",
          location: "Bengaluru",
          skill: "SEO • Social Media • Analytics",
          eligibility: "Graduates / Freshers",
          salary: "₹2.5 - ₹5 LPA",
          description:
            "Support digital campaigns, social media and online marketing activities.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Digital%20Marketing%20Executive&location=Bengaluru",
        },
        {
          title: "SEO Executive",
          company: "Digital Team",
          location: "Pune",
          skill: "SEO • Content • Analytics",
          eligibility: "Graduates with SEO knowledge",
          salary: "₹2.5 - ₹5 LPA",
          description:
            "Improve website visibility through SEO and content optimization.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=SEO%20Executive&location=Pune",
        },
        {
          title: "Social Media Executive",
          company: "Marketing Team",
          location: "Hyderabad",
          skill: "Social Media • Content • Analytics",
          eligibility: "Fresh graduates",
          salary: "₹2.5 - ₹5 LPA",
          description:
            "Manage social media content, campaigns and audience engagement.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Social%20Media%20Executive&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🔎",
          title: "SEO",
          description:
            "Learn search engine optimization and keyword research.",
          link:
            "https://www.youtube.com/results?search_query=seo+for+beginners",
        },
        {
          icon: "📱",
          title: "Social Media Marketing",
          description:
            "Learn social media strategy and content marketing.",
          link:
            "https://www.youtube.com/results?search_query=social+media+marketing+for+beginners",
        },
        {
          icon: "📢",
          title: "Google Ads",
          description:
            "Learn online advertising and campaign basics.",
          link:
            "https://www.youtube.com/results?search_query=google+ads+for+beginners",
        },
        {
          icon: "📊",
          title: "Analytics",
          description:
            "Learn website and marketing analytics.",
          link:
            "https://www.youtube.com/results?search_query=google+analytics+for+beginners",
        },
      ],
    },

    // ================= DEVOPS =================
    devops: {
      name: "DevOps",
      icon: "⚙️",
      totalSkills: 5,

      jobs: [
        {
          title: "Junior DevOps Engineer",
          company: "Technology Team",
          location: "Bengaluru",
          skill: "Linux • Git • Docker",
          eligibility: "BCA / BSc / BTech graduates",
          salary: "₹4 - ₹8 LPA",
          description:
            "Support development and deployment infrastructure and automation.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20DevOps%20Engineer&location=Bengaluru",
        },
        {
          title: "DevOps Intern",
          company: "Cloud Team",
          location: "Pune",
          skill: "Linux • Git • Docker",
          eligibility: "Graduates with DevOps knowledge",
          salary: "₹2 - ₹5 LPA",
          description:
            "Support CI/CD pipelines and development infrastructure.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=DevOps%20Intern&location=Pune",
        },
        {
          title: "Cloud DevOps Engineer",
          company: "Infrastructure Team",
          location: "Hyderabad",
          skill: "Docker • CI/CD • Kubernetes",
          eligibility: "Graduates with DevOps skills",
          salary: "₹4 - ₹8 LPA",
          description:
            "Manage deployment pipelines and cloud infrastructure.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Cloud%20DevOps%20Engineer&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🐧",
          title: "Linux",
          description:
            "Learn Linux commands and system administration.",
          link:
            "https://www.youtube.com/results?search_query=linux+for+devops",
        },
        {
          icon: "🔧",
          title: "Git & GitHub",
          description:
            "Learn version control and GitHub.",
          link:
            "https://www.youtube.com/results?search_query=git+github+for+beginners",
        },
        {
          icon: "🐳",
          title: "Docker",
          description:
            "Learn containers, images and Dockerfiles.",
          link:
            "https://www.youtube.com/results?search_query=docker+for+beginners",
        },
        {
          icon: "☸️",
          title: "Kubernetes",
          description:
            "Learn container orchestration fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=kubernetes+for+beginners",
        },
      ],
    },

    // ================= CLOUD =================
    cloud: {
      name: "Cloud",
      icon: "☁️",
      totalSkills: 5,

      jobs: [
        {
          title: "Cloud Support Engineer",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "Linux • AWS • Networking",
          eligibility: "BCA / BSc / BTech freshers",
          salary: "₹3 - ₹6 LPA",
          description:
            "Support cloud infrastructure and troubleshoot cloud services.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Cloud%20Support%20Engineer&location=Bengaluru",
        },
        {
          title: "Junior Cloud Engineer",
          company: "Cloud Team",
          location: "Pune",
          skill: "AWS • Linux • Networking",
          eligibility: "Graduates with cloud knowledge",
          salary: "₹4 - ₹7 LPA",
          description:
            "Work with cloud infrastructure and cloud-based applications.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Cloud%20Engineer&location=Pune",
        },
        {
          title: "Cloud Operations Engineer",
          company: "Cloud Operations",
          location: "Hyderabad",
          skill: "Linux • AWS • Docker",
          eligibility: "BCA / BSc / BTech graduates",
          salary: "₹3.5 - ₹7 LPA",
          description:
            "Monitor cloud systems and maintain reliable cloud infrastructure.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Cloud%20Operations%20Engineer&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🐧",
          title: "Linux",
          description:
            "Learn Linux commands and system fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=linux+for+beginners",
        },
        {
          icon: "🌐",
          title: "Networking",
          description:
            "Learn networking fundamentals for cloud.",
          link:
            "https://www.youtube.com/results?search_query=cloud+networking+for+beginners",
        },
        {
          icon: "☁️",
          title: "AWS",
          description:
            "Learn AWS services and cloud architecture.",
          link:
            "https://www.youtube.com/results?search_query=aws+cloud+for+beginners",
        },
        {
          icon: "🐳",
          title: "Docker",
          description:
            "Learn containers and Docker basics.",
          link:
            "https://www.youtube.com/results?search_query=docker+for+beginners",
        },
      ],
    },

    // ================= SOFTWARE DEVELOPMENT =================
    "software-development": {
      name: "Software Development",
      icon: "💻",
      totalSkills: 5,

      jobs: [
        {
          title: "Junior Software Developer",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "JavaScript • React • Git",
          eligibility: "BCA / BSc / BTech freshers",
          salary: "₹3 - ₹6 LPA",
          description:
            "Develop applications, fix bugs and work with development teams.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Software%20Developer&location=Bengaluru",
        },
        {
          title: "Frontend Developer",
          company: "Technology Team",
          location: "Pune",
          skill: "HTML • CSS • JavaScript • React",
          eligibility: "Graduates with frontend skills",
          salary: "₹3 - ₹6 LPA",
          description:
            "Build responsive websites and modern user interfaces.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Frontend%20Developer&location=Pune",
        },
        {
          title: "React Developer",
          company: "Development Team",
          location: "Hyderabad",
          skill: "React • JavaScript • Git",
          eligibility: "Graduates with React knowledge",
          salary: "₹3.5 - ₹7 LPA",
          description:
            "Develop interactive web applications using React.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=React%20Developer&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🌐",
          title: "HTML & CSS",
          description:
            "Learn website structure and responsive styling.",
          link:
            "https://www.youtube.com/results?search_query=html+css+for+beginners",
        },
        {
          icon: "⚡",
          title: "JavaScript",
          description:
            "Learn JavaScript programming fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=javascript+for+beginners",
        },
        {
          icon: "⚛️",
          title: "React",
          description:
            "Learn components, props, state and hooks.",
          link:
            "https://www.youtube.com/results?search_query=react+js+for+beginners",
        },
        {
          icon: "🔧",
          title: "Git & GitHub",
          description:
            "Learn version control and GitHub.",
          link:
            "https://www.youtube.com/results?search_query=git+github+for+beginners",
        },
      ],
    },

    // Old ID compatibility
    "software-developer": {
      name: "Software Development",
      icon: "💻",
      totalSkills: 5,

      jobs: [
        {
          title: "Junior Software Developer",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "JavaScript • React • Git",
          eligibility: "BCA / BSc / BTech freshers",
          salary: "₹3 - ₹6 LPA",
          description:
            "Develop applications, fix bugs and work with development teams.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Software%20Developer&location=Bengaluru",
        },
        {
          title: "Frontend Developer",
          company: "Technology Team",
          location: "Pune",
          skill: "HTML • CSS • JavaScript • React",
          eligibility: "Graduates with frontend skills",
          salary: "₹3 - ₹6 LPA",
          description:
            "Build responsive websites and modern user interfaces.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Frontend%20Developer&location=Pune",
        },
      ],

      courses: [
        {
          icon: "🌐",
          title: "HTML & CSS",
          description:
            "Learn website structure and responsive styling.",
          link:
            "https://www.youtube.com/results?search_query=html+css+for+beginners",
        },
        {
          icon: "⚡",
          title: "JavaScript",
          description:
            "Learn JavaScript programming fundamentals.",
          link:
            "https://www.youtube.com/results?search_query=javascript+for+beginners",
        },
        {
          icon: "⚛️",
          title: "React",
          description:
            "Learn React components and hooks.",
          link:
            "https://www.youtube.com/results?search_query=react+js+for+beginners",
        },
      ],
    },

    // ================= DATA ANALYTICS =================
    "data-analytics": {
      name: "Data Analytics",
      icon: "📊",
      totalSkills: 5,

      jobs: [
        {
          title: "Junior Data Analyst",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "Excel • SQL • Power BI",
          eligibility: "BCA / BSc / BTech freshers",
          salary: "₹3 - ₹5 LPA",
          description:
            "Analyze business data, create reports and dashboards.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Data%20Analyst&location=Bengaluru",
        },
        {
          title: "Business Analyst",
          company: "Fresher Opportunity",
          location: "Pune",
          skill: "Excel • SQL • Communication",
          eligibility: "Graduates with analytical skills",
          salary: "₹3 - ₹6 LPA",
          description:
            "Work with business data and support decision-making.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Business%20Analyst&location=Pune",
        },
        {
          title: "Power BI Analyst",
          company: "Analytics Team",
          location: "Hyderabad",
          skill: "Power BI • SQL • Excel",
          eligibility: "Graduates with Power BI knowledge",
          salary: "₹3.5 - ₹6 LPA",
          description:
            "Create dashboards and transform data into useful insights.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Power%20BI%20Analyst&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "📊",
          title: "Advanced Excel",
          description:
            "Learn formulas, Pivot Tables, XLOOKUP and data cleaning.",
          link:
            "https://www.youtube.com/results?search_query=advanced+excel+for+data+analysis",
        },
        {
          icon: "🗄️",
          title: "SQL",
          description:
            "Learn queries, joins and database analysis.",
          link:
            "https://www.youtube.com/results?search_query=sql+for+data+analysis",
        },
        {
          icon: "📈",
          title: "Power BI",
          description:
            "Build interactive dashboards and reports.",
          link:
            "https://www.youtube.com/results?search_query=power+bi+tutorial+for+beginners",
        },
        {
          icon: "🐍",
          title: "Python for Data Analysis",
          description:
            "Learn Python, Pandas and data analysis.",
          link:
            "https://www.youtube.com/results?search_query=python+for+data+analysis",
        },
      ],
    },

    // ================= QA TESTING =================
    "qa-testing": {
      name: "QA / Testing",
      icon: "🧪",
      totalSkills: 5,

      jobs: [
        {
          title: "QA Tester",
          company: "Entry Level",
          location: "Bengaluru",
          skill: "Manual Testing • SQL",
          eligibility: "BCA / BSc / BTech freshers",
          salary: "₹3 - ₹5 LPA",
          description:
            "Test software applications, identify bugs and prepare reports.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=QA%20Tester&location=Bengaluru",
        },
        {
          title: "Manual Tester",
          company: "Testing Team",
          location: "Pune",
          skill: "Manual Testing • SQL • API Testing",
          eligibility: "Graduates with testing knowledge",
          salary: "₹3 - ₹5.5 LPA",
          description:
            "Create test cases, execute tests and report defects.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Manual%20Tester&location=Pune",
        },
        {
          title: "Automation Tester",
          company: "QA Team",
          location: "Hyderabad",
          skill: "Selenium • Automation • Java",
          eligibility: "Graduates with automation knowledge",
          salary: "₹3.5 - ₹7 LPA",
          description:
            "Create automated test scripts and validate applications.",
          applyLink:
            "https://www.linkedin.com/jobs/search/?keywords=Automation%20Tester&location=Hyderabad",
        },
      ],

      courses: [
        {
          icon: "🧪",
          title: "Manual Testing",
          description:
            "Learn test cases, bug reporting and testing concepts.",
          link:
            "https://www.youtube.com/results?search_query=manual+testing+for+beginners",
        },
        {
          icon: "🗄️",
          title: "SQL for Testing",
          description:
            "Learn SQL for database testing.",
          link:
            "https://www.youtube.com/results?search_query=sql+for+software+testing",
        },
        {
          icon: "🔌",
          title: "API Testing",
          description:
            "Learn API testing and Postman.",
          link:
            "https://www.youtube.com/results?search_query=api+testing+postman+for+beginners",
        },
        {
          icon: "🤖",
          title: "Selenium",
          description:
            "Learn browser automation using Selenium.",
          link:
            "https://www.youtube.com/results?search_query=selenium+testing+for+beginners",
        },
      ],
    },
  };

  // Get data according to selected career
  const data =
    careerData[selectedCareer] ||
    careerData["data-analytics"];

  const completedSkills = selectedSkills.length;

  const progress = Math.min(
    100,
    Math.round(
      (completedSkills / data.totalSkills) * 100
    )
  );

  const [selectedJob, setSelectedJob] = useState(null);

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="dashboard-header">

        <div>
          <h1>
            Welcome, {user?.name || "User"}! 🚀
          </h1>

          <p>
            Your career journey starts here.
          </p>
        </div>

        <div className="header-buttons">

          <button
            className="profile-btn"
            onClick={onProfile}
          >
            👤 Profile
          </button>

          <button
            className="logout-btn"
            onClick={onLogout}
          >
            Logout
          </button>

        </div>

      </div>

      {/* TARGET CAREER */}
      <div className="career-dashboard-card">

        <p>Your Target Career</p>

        <h2>
          {data.icon} {data.name}
        </h2>

        <span>
          Keep learning and move closer to your dream career!
        </span>

      </div>

      {/* STATS */}
      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>🎯</h3>
          <h2>{completedSkills}</h2>
          <p>Skills Selected</p>
        </div>

        <div className="dashboard-card">
          <h3>📚</h3>

          <h2>
            {Math.max(
              0,
              data.totalSkills - completedSkills
            )}
          </h2>

          <p>Skills Remaining</p>
        </div>

        <div className="dashboard-card">
          <h3>📈</h3>
          <h2>{progress}%</h2>
          <p>Overall Progress</p>
        </div>

      </div>

      {/* PROGRESS */}
      <div className="progress-section">

        <h2>Learning Progress</h2>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          ></div>

        </div>

 <p>{progress}% completed</p>

      </div>

      {/* SELECTED SKILLS */}
      <div className="selected-section">

        <h2>Your Skills</h2>

        <div className="selected-skills">

          {selectedSkills.length > 0 ? (
            selectedSkills.map((skill) => (
              <span key={skill}>
                ✓ {skill}
              </span>
            ))
          ) : (
            <p>No skills selected yet.</p>
          )}

        </div>

      </div>

      {/* JOBS */}
      <div className="jobs-section">

        <div className="section-heading">

          <h2>💼 Recommended Jobs</h2>

          <p>
            Jobs that match your {data.name} career goal.
          </p>

        </div>

        <div className="jobs-grid">

          {data.jobs.map((job, index) => (

            <div
              className="job-card"
              key={index}
            >

              <div className="job-icon">
                💼
              </div>

              <h3>{job.title}</h3>

              <p className="job-company">
                {job.company}
              </p>

              <p className="job-location">
                📍 {job.location}
              </p>

              <p className="job-skills">
                🛠️ {job.skill}
              </p>

              <button
                className="view-job-btn"
                onClick={() => setSelectedJob(job)}
              >
                View Job →
              </button>

            </div>

          ))}

        </div>

      </div>

      {/* COURSES */}
      <div className="courses-section">

        <div className="section-heading">

          <h2>🎓 Recommended Courses</h2>

          <p>
            Learn important skills for your {data.name} career.
          </p>

        </div>

        <div className="courses-grid">

          {data.courses.map((course, index) => (

            <div
              className="course-card"
              key={index}
            >

              <div className="course-icon">
                {course.icon}
              </div>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <button
                onClick={() =>
                  window.open(
                    course.link,
                    "_blank"
                  )
                }
              >
                ▶ View Course
              </button>

            </div>

          ))}

        </div>

      </div>

      {/* JOB MODAL */}
      {selectedJob && (

        <div
          className="job-modal-overlay"
          onClick={() => setSelectedJob(null)}
        >

          <div
            className="job-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="close-job-modal"
              onClick={() => setSelectedJob(null)}
            >
              ✕
            </button>

            <div className="modal-job-icon">
              💼
            </div>

            <h2>{selectedJob.title}</h2>

            <p className="modal-company">
              🏢 {selectedJob.company}
            </p>

            <div className="job-detail-list">

              <div>
                <strong>📍 Location</strong>
                <span>
                  {selectedJob.location}
                </span>
              </div>

              <div>
                <strong>🛠️ Required Skills</strong>
                <span>
                  {selectedJob.skill}
                </span>
              </div>

              <div>
                <strong>🎓 Eligibility</strong>
                <span>
                  {selectedJob.eligibility}
                </span>
              </div>

              <div>
                <strong>💰 Salary</strong>
                <span>
                  {selectedJob.salary}
                </span>
              </div>

            </div>

            <div className="job-description">

              <h3>📝 Job Description</h3>

              <p>
                {selectedJob.description}
              </p>

            </div>

            <button
              className="apply-job-btn"
              onClick={() =>
                window.open(
                  selectedJob.applyLink,
                  "_blank"
                )
              }
            >
              🚀 Apply Now
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Dashboard;