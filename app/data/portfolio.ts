export const portfolioData = {
  personalInfo: {
    name: "Diestra Pradana Duta Ramadhan",
    email: "duta2711@gmail.com",
    phone: "082137881640",
    linkedin: "https://www.linkedin.com/in/diestrapradanadutaramadhan/",
    github: "https://github.com/dutaramadhan",
    role: "Based in Yogyakarta, Indonesia. Transforming ideas into intelligent solutions through AI, Machine Learning, and Web Development.",
    typingRoles: ["a Backend Developer", "an AI Developer"],
    summary:
      "I am a final-year Information Technology student at Universitas Gadjah Mada (UGM) with a strong passion for technology and programming. My primary interests lie in artificial intelligence and web development, where I enjoy building intelligent systems and scalable web applications. \nDriven by curiosity and continuous learning, I am motivated to contribute to the evolving tech industry and create impactful digital solutions. I am always eager to expand my skills, collaborate with like-minded individuals, and work on meaningful projects that challenge me to grow both technically and professionally.",
    // summary: `A final-year Information Technology student at Universitas Gadjah Mada (UGM) with a relentless curiosity for Artificial Intelligence and Web Development. I don't just write code; I build intelligent systems that bridge the gap between complex data and user-centric experiences. From crafting RAG pipelines to architecting dynamic web solutions, I am driven by the potential of technology to solve real-world problems. I'm ready to launch into the tech industry, collaborate with visionaries, and leave a lasting impact through innovation.`
  },
  heroStats: [
    {
      value: "6+",
      label: "service domains",
      detail: "Reservation, auth, accounting, HR, restaurant, and housekeeping",
    },
    {
      value: "4+",
      label: "AI workflows",
      detail: "RAG, semantic search, chatbots, and image generation",
    },
    {
      value: "20+",
      label: "tools mastered",
      detail: "Languages, frameworks, cloud tools, and deployment stacks",
    },
  ],
  featuredWork: [
    {
      title: "Microservices Property Management System",
      type: "Backend Engineering",
      summary:
        "Built a Golang and gRPC-based property management system with an API gateway and distributed internal services.",
      impact:
        "Designed service contracts and workflows for reservation, authentication, accounting, HR, restaurant, and housekeeping operations.",
      stack: ["Go", "gRPC", "Protocol Buffers", "REST API", "Docker"],
    },
    {
      title: "AI Knowledge Base for SMEs",
      type: "AI Engineering",
      summary:
        "Architected a domain-aware AI knowledge base that powers contextual chatbot conversations for small and medium businesses.",
      impact:
        "Improved response relevance through RAG pipelines, prompt strategy, and product-aware chat behavior.",
      stack: ["RAG", "Prompt Engineering", "NLP", "Hugging Face", "Python"],
    },
    {
      title: "Plant Disease Detection App",
      type: "Machine Learning",
      summary:
        "Led a Bangkit capstone Android app that uses TensorFlow and VGG16 to identify plant disease from images.",
      impact:
        "Connected machine learning experimentation with a practical mobile user flow for plant health screening.",
      stack: ["TensorFlow", "VGG16", "Computer Vision", "Android", "Flutter"],
    },
    {
      title: "Semantic Search for Policy Documents",
      type: "NLP Prototype",
      summary:
        "Developed semantic search pipelines to surface insights from internal policy documents and synthesize retrieved context.",
      impact:
        "Created a full-stack demo with Flask and Streamlit so stakeholders could explore AI-powered document retrieval.",
      stack: ["NLP", "Semantic Search", "Flask", "Streamlit", "Python"],
    },
  ],
  education: [
    {
      degree: "Bachelor of Engineering in Information Technology",
      institution: "Universitas Gadjah Mada",
      period: "2021 - 2025",
      gpa: "3.57",
    },
    {
      degree: "Natural Science",
      institution: "SMAN 1 Bantul",
      period: "2018 – 2021",
    },
  ],
  experience: [
    {
      role: "Backend Engineer",
      company: "Pulang ke Uttara",
      period: "10/2025 – Present",
      description: [
        "Built a microservices-based Property Management System using Golang and gRPC.",
        "Designed REST API Gateway to route client requests to internal services.",
        "Implemented distributed services for reservation, authentication, accounting, HR, restaurant, and housekeeping.",
        "Managed inter-service contracts using Protocol Buffers and centralized schema definitions.",
        "Containerized services with Docker & Docker Compose for scalable deployment.",
      ],
    },
    {
      role: "AI Engineer",
      company: "otomasi.ai",
      period: "05/2025 – 10/2025",
      description: [
        "Architected an AI knowledge base for SMEs, enabling dynamic and context-aware chatbot interactions.",
        "Engineered RAG pipelines to drastically improve chatbot accuracy and contextual understanding.",
        "Developed custom prompt engineering strategies for domain-specific behaviors (e.g., sales, support).",
        "Built a feature for personalized product image generation in chat responses.",
      ],
    },
    {
      role: "Cohort, Machine Learning Path",
      company: "Bangkit Academy",
      period: "08/2024 – 12/2024",
      description: [
        "Selected for Google's intensive ML program; mastered Deep Learning, NLP, and Computer Vision.",
        "Led a Capstone Project: An Android app for plant disease detection using TensorFlow & VGG16.",
        "Gained hands-on experience with advanced model deployment and data analysis techniques.",
      ],
    },
    {
      role: "Junior Project Lab Assistant",
      company: "DTETI FT UGM",
      period: "08/2024 – 12/2024",
      description: [
        "Mentored undergraduates in software development lifecycles and technical best practices.",
        "Guided students through debugging, version control (Git), and final project delivery.",
      ],
    },
    {
      role: "AI Engineer Intern",
      company: "PT Sarana Multi Infrastruktur (Persero)",
      period: "01/2024 – 03/2024",
      description: [
        "Developed semantic search pipelines using NLP to unlock insights from internal policy documents.",
        "Integrated Generative AI to synthesize context-aware answers from retrieved data.",
        "Built a full-stack demo with Flask and Streamlit to showcase AI capabilities to stakeholders.",
      ],
    },
    {
      role: "Member",
      company: "Night Login Application Development Community",
      period: "02/2023 – 02/2024",
      description: [
        "Collaborated on cross-platform mobile apps using Flutter.",
        "Participated in peer code reviews and community tech workshops.",
      ],
    },
    {
      role: "Lab Assistant (Basic Programming & Junior Project)",
      company: "DTETI FT UGM",
      period: "02/2023 – 06/2023 & 08/2024 – 12/2024",
      description: [
        "Delivered practical instruction on basic programming concepts including variables, loops, functions, and data structures using C++.",
        "Assisted students during lab sessions with hands-on tasks and debugging support.",
        "Mentored and assisted undergraduate students in the implementation of their Junior Projects, focusing on technical guidance and software development practices.",
        "Provided support in areas such as project planning, debugging, version control, and final presentation preparation.",
      ],
    },
    {
      role: "Tutorial Assistant (Differential Equations)",
      company: "DTETI FT UGM",
      period: "02/2023 – 06/2023",
      description: [
        "Mentored tutorial participant, fostering a solid understanding of fundamental concepts in differential equations and facilitating their proficiency in the topic.",
        "Provided support to reinforce classroom learning through problem-solving exercises and applied examples.",
      ],
    },
  ],
  honorsAndAwards: [
    {
      title: "Student Creativity Programs (PKM-PI) Grantee",
      institution: "Dikristek Kemdikbud",
      date: "06/2023",
      description:
        "Developed 'Wirasaku', a mobile application to assist Pokdarwis Goa Cemara in managing Goa Cemara Beach, Bantul.",
    },
  ],
  skills: {
    programming: [
      "Python",
      "C++",
      "C#",
      "JavaScript",
      "Typescript",
      "HTML",
      "CSS",
      "Dart",
      "SQL",
      "Go",
    ],
    frameworks: [
      "NodeJS",
      "ReactJS",
      "NextJS",
      "ExpressJS",
      "Flask",
      "FastAPI",
      "Streamlit",
      "Tailwind CSS",
      "TensorFlow",
      "Flutter",
      ".NET",
      "Hugging Face",
      "gRPC",
    ],
    tools: ["Docker", "AWS", "Microsoft Azure", "Git", "Figma"],
    softSkills: ["Teamwork", "Communication", "Teaching"],
  },
};
