export const hero = {
    name: "Batoul Hamdan",
    titles: ["Full Stack Engineer", "MERN Developer", "ASP.NET Core Dev", "AI Solutions Builder"],
    summary: "Full Stack Engineer with a Master's in Web Development. I build scalable architectures with MERN and ASP.NET Core, and bridge them with AI & LLM integrations.",
    email: "batoul.hamdan19@gmail.com",
    github: "https://github.com/BatoulHamdan",
    linkedin: "https://www.linkedin.com/in/batoul-hamdan-9b27aa256",
    phone: "+961 78 912 062",
}

export const skills = [
    {
        category: "Backend & Architecture",
        items: ["ASP.NET Core", "ASP.NET MVC", "Node.js", "Express.js", "REST APIs", "Microservices"],
    },
    {
        category: "Frontend",
        items: ["React.js", "Angular", "JavaScript", "React Flow", "HTML5 / CSS3", "Bootstrap"],
    },
    {
        category: "AI & Machine Learning",
        items: ["Python", "TensorFlow", "HuggingFace", "LLM Fine-Tuning", "LoRA", "NLP", "ETL Pipelines"],
    },
    {
        category: "Databases",
        items: ["SQL Server", "MongoDB", "MySQL", "Apache Solr", "SSRS"],
    },
    {
        category: "Tools",
        items: ["Git", "Postman", "JWT / OAuth", "SignalR", "VS Code"],
    },
]

export const experience = [
    {
        year: "2026",
        role: "Software Developer Intern",
        company: "Softwarezz",
        bullets: [
            "Engineered a secure CRM token management system using Node.js and MongoDB with OAuth flows for third-party platforms like Zoho.",
            "Architected a visual workflow automation builder with React Flow — event-driven chains with triggers, schedules, and templates.",
            "Developed middleware API endpoints to unify heterogeneous data structures, reducing integration complexity for external CRMs.",
            "Implemented encrypted token storage and JWT authentication for secure API consumption.",
        ],
    },
    {
        year: "2025",
        role: "Software Developer Intern",
        company: "Intalio",
        bullets: [
            "Built full-stack modules using ASP.NET Core and Angular with seamless UI-to-backend integration.",
            "Optimized Apache Solr search configurations, achieving a 45% boost in search performance.",
            "Designed complex SQL Server schemas and implemented production-grade SSRS reporting pipelines.",
        ],
    },
]

export const projects = [
    {
        icon: "🧠",
        title: "Arabic Article Summarizer",
        description: "Full NLP pipeline for preprocessing, training, and inference on Arabic text. Applied quantization techniques for optimized model size and performance.",
        stack: ["Python", "HuggingFace", "NLP", "LLM"],
        link: "git@github.com:BatoulHamdan/Arabic-Summarization.git",
    },
    {
        icon: "🖼️",
        title: "Image Caption Generator",
        description: "Deep learning model using CNNs for visual feature extraction and RNNs for sequence modeling to generate accurate image captions.",
        stack: ["TensorFlow", "CNN", "RNN", "Python"],
        link: "git@github.com:BatoulHamdan/Image-Caption-Generator.git",
    },
    {
        icon: "💬",
        title: "Real-Time Dating App",
        description: "Full-stack app with JWT authentication, profile management, and real-time messaging powered by SignalR.",
        stack: ["ASP.NET Core", "Angular", "SignalR", "JWT"],
        link: "git@github.com:BatoulHamdan/DatingApp.git",
    },
    {
        icon: "🛒",
        title: "JustBe Sports Wear Store",
        description: "Full e-commerce workflow with admin panel, product CRUD operations, and shopping cart logic.",
        stack: ["ASP.NET Core", "ASP.NET MVC", "SQL Server"],
        link: "git@github.com:BatoulHamdan/JustBeSports.git",
    },
    {
        icon: "📅",
        title: "EventManager App",
        description: "MERN stack app with JWT auth, protected routes, event CRUD, image uploads, and automated email notifications.",
        stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
        link: "git@github.com:BatoulHamdan/EventManager.git",
    },
    {
        icon: "⚡",
        title: "Data Injection Pipeline",
        description: "Automated ETL pipeline processing 50,000+ records daily. Reduced manual data entry workload by 80%.",
        stack: ["Python", "MySQL", "ETL"],
        link: "",
    },
]

export const education = [
    { year: "2024–2025", degree: "MSc Web Development", school: "Lebanese University" },
    { year: "2023–2024", degree: "MSc Computer Science", school: "Lebanese University" },
    { year: "2019–2023", degree: "BSc Computer Science", school: "Lebanese University" },
]

export const certifications = [
    { title: "Next.js Web Dev: Master this Powerful React Framework", year: "2026" },
    { title: "NodeJS MasterClass — Scalable APIs & AI Integration", year: "2024" },
    { title: "React Complete Developer Course", year: "2024" },
    { title: "AI Data Annotation — Digital Opportunity Trust", year: "2023" },
]