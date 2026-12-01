"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.staticPortfolioProjects = exports.staticProjects = exports.staticCourses = void 0;
// Static course data - 14 courses from CSUMB
exports.staticCourses = [
    {
        id: "cst-363",
        title: "CST 363: Database Management",
        credits: 4,
        term: "Spring 2024 - Term A",
        description: "This course provides balanced coverage of database use and design, focusing on relational databases. Students will learn to design relational schemas, write SQL queries, access a DB programmatically, and perform database administration. Students will gain a working knowledge of the algorithms and data structures used in query evaluation and transaction processing. Students will also learn to apply newer database technologies such as XML, NoSQL, and Hadoop.",
        status: "completed",
        learningOutcomes: ["Design and normalize relational databases", "Write complex SQL queries and stored procedures", "Understand transaction management and concurrency", "Optimize database performance"],
        skills: ["SQL", "Database Design", "MySQL", "Database Administration", "Normalization"],
        createdAt: new Date("2024-03-01"),
        updatedAt: new Date("2024-03-01")
    },
    {
        id: "cst-300",
        title: "CST 300: Major ProSeminar",
        credits: 4,
        term: "Spring 2021 - Term A",
        description: "Helps students identify and articulate personal, professional, and social goals. Provides an integrated overview of the computer science and communication design majors and their requirements. Students develop a plan for their learning goals. Students learn writing, presentation, research and critical-thinking skills within the diversified fields of information technology and communication design. Students learn how to analyze, predict, and articulate trends in the academic, public service.",
        status: "completed",
        learningOutcomes: ["Understanding of CS career paths and opportunities", "Academic planning and course sequencing", "Professional development and networking skills", "Research methodology and academic writing"],
        skills: ["Academic Planning", "Professional Development", "Research Methods"],
        createdAt: new Date("2021-03-01"),
        updatedAt: new Date("2021-03-01")
    },
    {
        id: "cst-334",
        title: "CST 334: Operating Systems",
        credits: 4,
        term: "Spring 2024 - Term B",
        description: "Students in this course will learn about the use and design of modern operating systems, focusing on Linux. On the \"use\" side, students will learn the Linux command line, to write shell scripts, and to build programs with GNU utilities like awk, sed, and make. On the \"design\" side, students will develop a deep understanding of process management, memory management, file systems, and concurrency, and how they apply to modern technologies like virtualization and cloud computing.",
        status: "completed",
        learningOutcomes: ["Understand process scheduling and management", "Implement memory management algorithms", "Work with file systems and I/O operations", "Program using system calls and threading"],
        skills: ["C Programming", "Unix/Linux", "System Programming", "Process Management", "Memory Management"],
        createdAt: new Date("2024-04-01"),
        updatedAt: new Date("2024-04-01")
    },
    {
        id: "cst-462s",
        title: "CST 462S: Race, Gender, Class in the Digital World",
        credits: 3,
        term: "Fall 2024 - Term B",
        description: "Provides students with key knowledge of race, gender, class and social justice especially in relation to technology in today's digital world. Students challenge the barriers of expertise, gender, race, class, and location that restrict wider access to and understanding of the production and usage of new technologies. Students will engage in a practical experience in the community via their service placements, which will provide depth and context for considering questions of justice, equality, social responsibilities and the complexities of technology and its societal impact. The course uses scenario based approach combining presentations, discussions, and reflections to allow students explore the relationship between critical reflection and action on the topics mentioned above.",
        status: "completed",
        learningOutcomes: ["Analyze social impacts of technology on different communities", "Understand ethical implications in computing", "Examine diversity and inclusion in tech industry", "Critique digital systems for bias and accessibility"],
        skills: ["Ethics in Computing", "Social Impact Analysis", "Critical Thinking", "Diversity & Inclusion"],
        createdAt: new Date("2024-11-01"),
        updatedAt: new Date("2024-11-01")
    },
    {
        id: "cst-311",
        title: "CST 311: Introduction to Computer Networking",
        credits: 4,
        term: "Summer 2024 - Term A",
        description: "Survey of Telecomm and Data Comm Technology Fundamentals, Local Area Network, Wide Area Network, Internet and internetworking protocols including TCP/IP, network security and performance, emerging industry trends such as voice over the network and high speed networking. Designed as a foundation for students who wish to pursue more advanced network studies including certificate programs. Includes hands-on networking labs that incorporate Cisco CCNA lab components.",
        status: "completed",
        learningOutcomes: ["Understand network protocols and architecture", "Analyze network performance and troubleshoot issues", "Implement network applications and services", "Configure and manage network security"],
        skills: ["Network Protocols", "TCP/IP", "Network Security", "Network Administration", "Python"],
        createdAt: new Date("2024-06-01"),
        updatedAt: new Date("2024-06-01")
    },
    {
        id: "cst-370",
        title: "CST 370: Algorithms",
        credits: 4,
        term: "Fall 2024 - Term A",
        description: "Students learn important data structures in computer science and acquire fundamental algorithm design techniques to get the efficient solutions to several computing problems from various disciplines. Topics include the analysis of algorithm efficiency, hash, heap, graph, tree, sorting and searching, brute force, divide-and-conquer, decrease-and-conquer, transform-and-conquer, dynamic programming, and greedy programming.",
        status: "completed",
        learningOutcomes: ["Analyze algorithm complexity and efficiency", "Implement fundamental data structures", "Design and optimize algorithms", "Solve complex computational problems"],
        skills: ["Algorithm Design", "Data Structures", "Complexity Analysis", "Python", "Problem Solving"],
        createdAt: new Date("2024-09-01"),
        updatedAt: new Date("2024-09-01")
    },
    {
        id: "cst-338",
        title: "CST 338: Software Design",
        credits: 4,
        term: "Fall 2023 - Term B",
        description: "Prepares students for large-scale software development using software engineering principles and techniques. Coverage includes software process, requirements analysis and specification, software design, implementation, testing, and project management. Students are expected to work in teams to carry out a realistic software project.",
        status: "completed",
        learningOutcomes: ["Master object-oriented programming concepts", "Apply design patterns to solve common problems", "Understand software architecture principles", "Develop large-scale software projects"],
        skills: ["Java", "Object-Oriented Programming", "Design Patterns", "Software Architecture"],
        createdAt: new Date("2023-11-01"),
        updatedAt: new Date("2023-11-01")
    },
    {
        id: "cst-438",
        title: "CST 438: Software Engineering",
        credits: 4,
        term: "Spring 2025 - Term B",
        description: "Software development lifecycle, project management, testing, and quality assurance. Focus on team collaboration, agile methodologies, and large-scale software project development.",
        status: "completed",
        learningOutcomes: ["Apply software engineering best practices", "Work effectively in development teams", "Implement testing and quality assurance", "Manage software projects using agile methodologies"],
        skills: ["Agile Development", "Testing", "Team Collaboration", "Project Management", "Software Architecture"],
        createdAt: new Date("2025-04-01"),
        updatedAt: new Date("2025-04-01")
    },
    {
        id: "cst-329",
        title: "CST 329: Reasoning with Logic",
        credits: 3,
        term: "Summer 2025 - Term A",
        description: "Logical reasoning in computer science, formal methods, and mathematical proof techniques. Focus on propositional logic, predicate logic, and their applications in computing.",
        status: "completed",
        learningOutcomes: ["Apply logical reasoning to problem solving", "Understand formal methods in computer science", "Construct mathematical proofs", "Use logic in algorithm verification"],
        skills: ["Logical Reasoning", "Formal Methods", "Mathematical Proofs", "Critical Thinking"],
        createdAt: new Date("2025-06-01"),
        updatedAt: new Date("2025-06-01")
    },
    {
        id: "cst-383",
        title: "CST 383: Introduction to Data Science",
        credits: 4,
        term: "Spring 2025 - Term A",
        description: "Provides students with key knowledge of race, gender, class and social justice especially in relation to technology in today's digital world. Students challenge the barriers of expertise, gender, race, class, and location that restrict wider access to and understanding of the production and usage of new technologies. Students will engage in a practical experience in the community via their service placements, which will provide depth and context for considering questions of justice, equality, social responsibilities and the complexities of technology and its societal impact. The course uses scenario based approach combining presentations, discussions, and reflections to allow students explore the relationship between critical reflection and action on the topics mentioned above.",
        status: "completed",
        learningOutcomes: ["Perform statistical analysis on large datasets", "Create effective data visualizations", "Apply machine learning algorithms", "Communicate data insights effectively"],
        skills: ["Python", "Pandas", "Matplotlib", "Scikit-learn", "Statistical Analysis", "Machine Learning"],
        createdAt: new Date("2025-03-01"),
        updatedAt: new Date("2025-03-01")
    },
    {
        id: "cst-336",
        title: "CST 336: Internet Programming",
        credits: 4,
        term: "Summer 2024 - Term B",
        description: "Survey of Telecomm and Data Comm Technology Fundamentals, Local Area Network, Wide Area Network, Internet and internetworking protocols including TCP/IP, network security and performance, emerging industry trends such as voice over the network and high speed networking. Designed as a foundation for students who wish to pursue more advanced network studies including certificate programs. Includes hands-on networking labs that incorporate Cisco CCNA lab components.",
        status: "completed",
        learningOutcomes: ["Develop full-stack web applications", "Understand client-server architecture", "Implement secure web applications", "Use modern web development frameworks"],
        skills: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Web Security"],
        createdAt: new Date("2024-07-01"),
        updatedAt: new Date("2024-07-01")
    },
    {
        id: "cst-489",
        title: "CST 489: Capstone Project Planning",
        credits: 1,
        term: "Summer 2025 - Term A",
        description: "Students create a detailed proposal of a substantial, professional level project with an approval of the student's capstone advisor. Students learn and practice project planning, collaboration and writing skills required in the industry.",
        status: "completed",
        learningOutcomes: ["Plan and design capstone projects", "Conduct research and literature reviews", "Develop project proposals and timelines", "Prepare for project implementation"],
        skills: ["Project Planning", "Research Methods", "Technical Writing", "Timeline Management"],
        createdAt: new Date("2025-06-01"),
        updatedAt: new Date("2025-06-01")
    },
    {
        id: "cst-499",
        title: "CST 499: Directed Group Capstone",
        credits: 4,
        term: "Summer 2025 - Term B",
        description: "Culminating capstone project demonstrating mastery of computer science concepts. Team-based development of a significant software project with real-world applications.",
        status: "completed",
        learningOutcomes: ["Demonstrate mastery of CS concepts", "Complete a significant software project", "Work effectively in project teams", "Present technical work to stakeholders"],
        skills: ["Full-Stack Development", "Team Leadership", "Project Management", "Technical Presentation"],
        createdAt: new Date("2025-07-01"),
        updatedAt: new Date("2025-07-01")
    },
    {
        id: "cst-328",
        title: "CST 328: Digital Art and Design",
        credits: 3,
        term: "Fall 2024 - Term B",
        description: "Provides students with key knowledge of race, gender, class and social justice especially in relation to technology in today's digital world. Students challenge the barriers of expertise, gender, race, class, and location that restrict wider access to and understanding of the production and usage of new technologies. Students will engage in a practical experience in the community via their service placements, which will provide depth and context for considering questions of justice, equality, social responsibilities and the complexities of technology and its societal impact. The course uses scenario based approach combining presentations, discussions, and reflections to allow students explore the relationship between critical reflection and action on the topics mentioned above.",
        status: "completed",
        learningOutcomes: ["Create digital art and multimedia projects", "Apply design principles to digital media", "Use professional design software and tools", "Develop interactive and accessible designs"],
        skills: ["Digital Design", "Creative Technology", "Design Software", "Interactive Media", "Visual Communication"],
        createdAt: new Date("2024-11-01"),
        updatedAt: new Date("2024-11-01")
    }
];
// Static coursework project data - 15 projects
exports.staticProjects = [
    { id: 2, courseId: "cst-363", name: "Web Application Prescription Database", description: "Built a web-based prescription tracking system to manage doctors, patients, drugs, prescriptions, pharmacies, and inventory. Designed and implemented a relational database using MySQL with normalized schema, foreign key constraints, and error handling. Developed patient registration, prescription creation, and fill tracking with data validation and dynamic updates.", technologies: ["MySQL", "SQL", "Database Design"], videoUrl: "", githubUrl: "", demoUrl: "", documentUrl: "https://drive.google.com/file/d/1XlIJX2YjnDpSIiLzfA_XkwMKqwfRyGks/view?usp=drive_link", createdAt: new Date(), updatedAt: new Date() },
    { id: 3, courseId: "cst-334", name: "Beyond processor-centric operating systems", description: "In this project you will select a research paper from a scientific conference to read. Individually, you will read the paper you and your team select and think about how it fits into the overall topics we cover in class. As a team, you will discuss your understanding of the paper and any questions it leaves in your find. With your team, you will make a presentation introducing your classmates to the paper's findings and how it relates to the larger context of operating systems.", technologies: null, videoUrl: "https://drive.google.com/file/d/1XEryjAsZXaE0s3sHW75x2be6YHhZ2RuB/view?usp=drive_link", githubUrl: "", demoUrl: "", documentUrl: "https://drive.google.com/file/d/1RpxAa_3p_RqAbKF8PFVGOyig2N_yQqEi/view?usp=drive_link", createdAt: new Date(), updatedAt: new Date() },
    { id: 4, courseId: "cst-311", name: "TLS-enabled servers on a mininet network", description: "Set up the mininet network and write programs for the TLS-enabled chat server.", technologies: ["Python", "Mininet", "Network Protocols"], videoUrl: "https://drive.google.com/file/d/1Z16ZUWOVPfXoTIcT9rXpDBKgPAy8ohiv/view?usp=drive_link", githubUrl: "https://github.com/tdthompson650/CST311Assignment4", demoUrl: "", documentUrl: "", createdAt: new Date(), updatedAt: new Date() },
    { id: 5, courseId: "cst-336", name: "Web Application", description: "In this group assignment, your team will design and develop a full-stack web application that demonstrates your understanding of front-end development, back-end logic, database integration, and user authentication.", technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"], videoUrl: "https://drive.google.com/file/d/1Ce64llYDhjVYnpzP5_--k1Sg0OaeQCTz/view?usp=sharing", githubUrl: "https://github.com/lupsanchez/CST363_Final_Project", demoUrl: "", documentUrl: "https://drive.google.com/file/d/1YMzhvSno7DoE1QscspyAFL7LWK72-UNb/view?usp=drive_link", createdAt: new Date(), updatedAt: new Date() },
    { id: 6, courseId: "cst-370", name: "Summary", description: "Gained hands-on experience with key algorithmic techniques including brute force, divide-and-conquer, greedy, and dynamic programming. Implemented and analyzed data structures such as graphs, trees, heaps, and hash tables. Applied algorithm design to real-world problem-solving in computing.", technologies: null, videoUrl: "", githubUrl: "", demoUrl: "", documentUrl: "", createdAt: new Date(), updatedAt: new Date() },
    { id: 7, courseId: "cst-462s", name: "Research Project", description: "The Accessibility Gap in Wildlife Conservation Technology", technologies: ["Research Methods", "Data Analysis", "Academic Writing"], videoUrl: "", githubUrl: "", demoUrl: "", documentUrl: "https://drive.google.com/file/d/1o0u1CkOYQWuxOZ17HQX9u63XrUTfwJ4F/view?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 8, courseId: "cst-328", name: "Design Iterations and Interactive Prototyping", description: "Personal digital art portfolio showcasing various design skills including graphics, animations, and interactive elements.", technologies: ["Design Software", "Interactive Media", "Web Design"], videoUrl: "https://drive.google.com/file/d/17S-5VV_VWqIM-4g2VbKEPo9Jzkcy99er/view?usp=sharing", githubUrl: "", demoUrl: "https://www.figma.com/proto/akGrwuXE7Wco2Mi81y3OaI/Hydration-Buddy?node-id=0-1&t=V0pL0ZhXiaOjYq6p-1", documentUrl: "https://docs.google.com/presentation/d/1EG-DqvVOObY7deUEWGiJpmzJoGJK52Bj3MR3T8v39M4/edit?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 9, courseId: "cst-383", name: "Student Performance Analytics", description: "Data analysis project examining factors affecting student academic performance with predictive modeling and interactive visualizations.", technologies: ["Python", "Pandas", "Matplotlib", "Scikit-learn"], videoUrl: "https://drive.google.com/file/d/113IU3CJKwrH_LHQ7x-hbuSqNhAEAzTvY/view?usp=sharing", githubUrl: "https://github.com/vosk5271/CST-383-Team-Project", demoUrl: "", documentUrl: "https://colab.research.google.com/drive/1YpANZcmjxcr-sTACoIIfwgCcpbPfMQle?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 10, courseId: "cst-438", name: "Team Project Student Management Web Portal", description: "Build a student management web application.", technologies: ["React", "Node.js", "PostgreSQL", "Socket.io"], videoUrl: "", githubUrl: "https://github.com/cst438-team04", demoUrl: "", documentUrl: "", createdAt: new Date(), updatedAt: new Date() },
    { id: 12, courseId: "cst-489", name: "Capstone Project Proposal", description: "Comprehensive proposal for capstone project including research, technical specifications, implementation timeline, and expected outcomes.", technologies: ["Research Methods", "Technical Writing", "Project Planning"], videoUrl: "https://drive.google.com/file/d/1BULnB6yPNMJpuSRESPdjGW0RqNLgQdgD/view?usp=sharing", githubUrl: "", demoUrl: "http://capstone.arthurvoskanyan.com", documentUrl: "https://drive.google.com/file/d/12Th0Zt83KzifP9PByfUkvIjGrGBWXYkM/view?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 15, courseId: "cst-300", name: "Industry Analysis Paper", description: "For this paper, students are required to look closely at the industry they intend to pursue in their professional career. Students who do not have a specific career goal just yet should plan to write on one of their possible career interests. Those with goals not specific to a single field should choose any industry they are interested in for the purposes of this assignment.", technologies: null, videoUrl: null, githubUrl: null, demoUrl: null, documentUrl: "https://drive.google.com/file/d/1207mjjNxOFB470l3nn7z9YBDUEp9xHxR/view?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 16, courseId: "cst-300", name: "Ethics Argument Paper", description: "You will write an argument between two opposing stakeholders on a technology related issue using ethical frameworks (two total). Use a different ethical framework for each side of the argument. Each side of the discussion must argue why they think their position is the correct course of action. You should be able to examine and articulate two different perspectives without personal bias. You will then take a side on the issue and explain why you took this position.", technologies: null, videoUrl: null, githubUrl: null, demoUrl: null, documentUrl: "https://drive.google.com/file/d/18dp1v4lmTRtHTgw6yWiG6-SZ2eE7TLG2/view?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 17, courseId: "cst-338", name: "E-Commerce App", description: "Developed an Android-based E-Commerce application that allows users to browse products, manage a shopping cart, make purchases, and track order history. The app includes functionality for both regular users and administrators, such as item management and user account operations.", technologies: ["Java", "Android Studio", "SQLite", "Draw.io", "GitHub"], videoUrl: "https://drive.google.com/file/d/1mq9aUu1ZPSblwrkFqC6rYlpOO-G90gTW/view?usp=drive_link", githubUrl: "https://github.com/lupsanchez/E_Commerce_App", demoUrl: null, documentUrl: "https://drive.google.com/file/d/1Ojj3rHWOH8T_dKDIi7g2oWomYy8yfiZ_/view?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 20, courseId: "cst-329", name: "Summary", description: "Course focused on foundational logical reasoning skills used in computer science. Covered propositional and predicate logic, truth tables, logical equivalence, and formal proof techniques including natural deduction and Fitch-style proofs. Emphasis was placed on applying logic to software verification, algorithm analysis, and formal system specification.", technologies: ["proof-checker.com"], videoUrl: null, githubUrl: null, demoUrl: null, documentUrl: "https://docs.google.com/document/d/1ffv5-3uxFm754I7AuanGfkp1Z0hkM4h-qkC00TBhxGo/edit?usp=sharing", createdAt: new Date(), updatedAt: new Date() },
    { id: 21, courseId: "cst-499", name: "Capstone Project", description: "Built a community-driven web application for Final Fantasy XIV art events (\"art parties\"). Designed and implemented a relational database using Supabase (Postgres) with normalized schema and foreign key constraints. Developed event creation, RSVP management, and artwork sharing with data validation, user authentication (Google OAuth, email sign-in), and dynamic updates via a React + Express frontend/backend stack. Integrated Cloudflare R2 for image storage and deployed with Netlify and Render.", technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "ShadCN/UI", "React Router", "Node.js", "Express", "Supabase (Postgres)", "Supabase Auth", "Google OAuth", "Cloudflare R2", "Supabase Storage", "Google Authentication", "FFXIV Character API", "Netlify", "Render", "GitHub", "Figma", "DaVinci Resolve"], videoUrl: "https://www.youtube.com/watch?v=T9i9xwW3YzU", githubUrl: "https://github.com/orgs/Capstone-SigArt/repositories", demoUrl: "https://gleaming-sundae-7ffc62.netlify.app/", documentUrl: "https://drive.google.com/file/d/1A6p_0kG0MolMfBbjK9f92dm6oXDAZyl6/view?usp=sharing", createdAt: new Date(), updatedAt: new Date() }
];
// Static portfolio project data - 4 featured projects
exports.staticPortfolioProjects = [
    {
        id: 1,
        title: "TACMO Report Card Generator",
        description: "Replaced a messy Google Sheets/Apps Script workflow that generated one tab per page per student. With 600 students, the old system created huge, inconsistent workbooks. This proper application streamlines report card generation, making the process more efficient and maintainable for educators.",
        technologies: ["React", "TypeScript", "Node.js", "Google Sheets API"],
        githubUrl: null,
        demoUrl: null,
        imageUrl: null,
        featured: true,
        category: "Full-Stack",
        status: "completed",
        createdAt: new Date("2024-01-01"),
        updatedAt: new Date("2024-01-01")
    },
    {
        id: 2,
        title: "SigArt",
        description: "Built a community-driven web application for Final Fantasy XIV art events (\"art parties\"). Designed and implemented a relational database using Supabase (Postgres) with normalized schema and foreign key constraints. Developed event creation, RSVP management, and artwork sharing with data validation, user authentication (Google OAuth, email sign-in), and dynamic updates via a React + Express frontend/backend stack. Integrated Cloudflare R2 for image storage and deployed with Netlify and Render.",
        technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Supabase", "PostgreSQL", "Google OAuth", "Cloudflare R2"],
        githubUrl: "https://github.com/orgs/Capstone-SigArt/repositories",
        demoUrl: "https://gleaming-sundae-7ffc62.netlify.app/",
        imageUrl: null,
        featured: true,
        category: "Full-Stack",
        status: "completed",
        createdAt: new Date("2025-07-01"),
        updatedAt: new Date("2025-07-01")
    },
    {
        id: 3,
        title: "FrugalFindr",
        description: "An application to help users find and track the best deals and prices. Currently in active development.",
        technologies: ["React", "TypeScript", "Supabase", "PostgreSQL"],
        githubUrl: "https://github.com/lupsanchez/FrugalFindr",
        demoUrl: null,
        imageUrl: null,
        featured: true,
        category: "Full-Stack",
        status: "in_development",
        createdAt: new Date("2024-11-01"),
        updatedAt: new Date("2024-11-01")
    },
    {
        id: 4,
        title: "Invoice & Tax Tracker",
        description: "A business management tool built for my dad's business to streamline invoice generation and tax tracking. Improves workflow efficiency and financial record-keeping.",
        technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
        githubUrl: null,
        demoUrl: null,
        imageUrl: null,
        featured: false,
        category: "Full-Stack",
        status: "in_development",
        createdAt: new Date("2024-10-01"),
        updatedAt: new Date("2024-10-01")
    }
];
//# sourceMappingURL=staticData.js.map