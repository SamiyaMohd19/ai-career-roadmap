// Career Roadmap Database for the AI Generator

const ALL_SKILLS = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Vue.js", "Angular", "Svelte", 
  "Next.js", "Nuxt.js", "TailwindCSS", "Bootstrap", "Sass", "Redux", "Zustand", "Webpack", 
  "Vite", "Node.js", "Express.js", "FastAPI", "Django", "Flask", "Ruby on Rails", "Spring Boot", 
  "NestJS", "GraphQL", "REST APIs", "gRPC", "PostgreSQL", "MySQL", "MongoDB", "Redis", 
  "SQLite", "Cassandra", "Prisma", "Sequelize", "Mongoose", "Firebase", "Supabase", "Git", 
  "GitHub", "Docker", "Kubernetes", "AWS", "Google Cloud (GCP)", "Microsoft Azure", "Terraform", 
  "Ansible", "CI/CD (GitHub Actions/Jenkins)", "Linux Command Line", "Nginx", "System Design", 
  "Python", "R", "SQL", "Pandas", "NumPy", "Scikit-Learn", "TensorFlow", "PyTorch", 
  "Keras", "Matplotlib", "Seaborn", "Tableau", "Power BI", "Excel", "Data Cleaning", 
  "A/B Testing", "Statistics", "Linear Algebra", "Calculus", "Probability", "NLP", 
  "Computer Vision", "LLMs & Prompt Engineering", "Hugging Face", "MLOps", "Data Pipelines (Airflow)",
  "Network Security", "Cryptography", "Penetration Testing", "Wireshark", "Metasploit", 
  "SIEM Tools (Splunk)", "Linux Hardening", "OWASP Top 10", "Incident Response", "Figma", 
  "Adobe XD", "Wireframing", "User Research", "Information Architecture", "Prototyping", 
  "Design Systems", "Usability Testing", "Agile/Scrum", "Jira", "Jest", "Cypress", "Postman"
];

const CAREER_DATABASE = {
  "frontend": {
    title: "Frontend Web Developer",
    description: "Build beautiful, highly interactive, responsive websites and client-side web applications using modern technologies.",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "TailwindCSS", "Git", "GitHub", "Vite", "REST APIs", "Jest"],
    phases: [
      {
        name: "Phase 1: Web Development Foundations",
        description: "Master the building blocks of the web and learn to structure, style, and make layouts interactive.",
        topics: [
          {
            id: "fe_html",
            name: "HTML5 & Semantic Markup",
            hours: 15,
            skills: ["HTML5"],
            description: "Learn document structure, forms, SEO tags, accessibility (a11y) essentials, and modern semantic elements.",
            resources: [
              { name: "MDN Web Docs - HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", type: "Docs" },
              { name: "freeCodeCamp HTML Course", url: "https://www.youtube.com/watch?v=kUMe1FH4CHE", type: "Video" }
            ]
          },
          {
            id: "fe_css",
            name: "CSS3: Styling, Flexbox & CSS Grid",
            hours: 30,
            skills: ["CSS3", "TailwindCSS"],
            description: "Master layouts with Flexbox, CSS Grid, custom variables, transitions, animations, and responsive media queries.",
            resources: [
              { name: "CSS-Tricks Flexbox Guide", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", type: "Docs" },
              { name: "Kevin Powell CSS Channel", url: "https://www.youtube.com/@KevinPowell", type: "Video" }
            ]
          },
          {
            id: "fe_js",
            name: "Modern JavaScript (ES6+)",
            hours: 50,
            skills: ["JavaScript"],
            description: "Understand variables, arrow functions, array methods, async/await, fetch API, DOM manipulation, and scope.",
            resources: [
              { name: "JavaScript.info", url: "https://javascript.info/", type: "Tutorial" },
              { name: "Eloquent JavaScript", url: "https://eloquentjavascript.net/", type: "Book" }
            ]
          },
          {
            id: "fe_git",
            name: "Version Control with Git & GitHub",
            hours: 12,
            skills: ["Git", "GitHub"],
            description: "Learn repositories, committing, branching, merge conflicts, pull requests, and publishing with GitHub Pages.",
            resources: [
              { name: "GitHub Skills Guide", url: "https://skills.github.com/", type: "Interactive" },
              { name: "Git & GitHub Crash Course", url: "https://www.youtube.com/watch?v=RGOj5yH7evk", type: "Video" }
            ]
          }
        ]
      },
      {
        name: "Phase 2: Modern JS Frameworks & Tools",
        description: "Adopt interactive JavaScript libraries, build pipelines, and learn modern CSS architectures.",
        topics: [
          {
            id: "fe_react",
            name: "React.js Framework",
            hours: 60,
            skills: ["React"],
            description: "Build reusable UI components, manage state with hooks (useState, useEffect, useContext), and fetch dynamic data.",
            resources: [
              { name: "Official React Docs", url: "https://react.dev/", type: "Docs" },
              { name: "Scrimba Learn React Course", url: "https://scrimba.com/learn/learnreact", type: "Interactive" }
            ]
          },
          {
            id: "fe_tailwind",
            name: "TailwindCSS & Component Libraries",
            hours: 15,
            skills: ["TailwindCSS"],
            description: "Learn utility-first styling, responsive modifier variants, and integrating UI kits like Shadcn UI or Radix.",
            resources: [
              { name: "Tailwind CSS Documentation", url: "https://tailwindcss.com/docs", type: "Docs" }
            ]
          },
          {
            id: "fe_ts",
            name: "TypeScript Foundations",
            hours: 25,
            skills: ["TypeScript"],
            description: "Incorporate static types, interfaces, generics, type assertion, and integrate TypeScript with React components.",
            resources: [
              { name: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", type: "Docs" },
              { name: "TypeScript Tutorial for Beginners", url: "https://www.youtube.com/watch?v=d56mG7DezGs", type: "Video" }
            ]
          },
          {
            id: "fe_apis",
            name: "API Integration & Client-Side Routing",
            hours: 20,
            skills: ["REST APIs"],
            description: "Consume REST and GraphQL APIs, use React Router, handle loading states, global alerts, and handle error boundaries.",
            resources: [
              { name: "How to fetch data in React", url: "https://www.freecodecamp.org/news/how-to-fetch-data-in-react/", type: "Tutorial" }
            ]
          }
        ]
      },
      {
        name: "Phase 3: Production Frameworks, Testing & Deployments",
        description: "Scale applications using meta-frameworks, write thorough testing, and optimize web performance.",
        topics: [
          {
            id: "fe_next",
            name: "Next.js Production Framework",
            hours: 45,
            skills: ["Next.js"],
            description: "Master Server-Side Rendering (SSR), Static Site Generation (SSG), App Router directory structure, API routes, and SEO optimization.",
            resources: [
              { name: "Next.js Learn Dashboard", url: "https://nextjs.org/learn", type: "Docs" }
            ]
          },
          {
            id: "fe_testing",
            name: "Testing Web Apps (Jest & Cypress)",
            hours: 20,
            skills: ["Jest"],
            description: "Write unit tests with Jest and React Testing Library; create automated End-to-End browser tests with Cypress.",
            resources: [
              { name: "Testing Library Recipes", url: "https://testing-library.com/docs/recipes/", type: "Docs" }
            ]
          },
          {
            id: "fe_performance",
            name: "Web Performance, Security & CDN Deployments",
            hours: 15,
            skills: ["Vite"],
            description: "Optimize images, lazy load components, monitor Core Web Vitals, implement HTTPS practices, and deploy on Vercel, Netlify, or AWS.",
            resources: [
              { name: "web.dev Learn Performance", url: "https://web.dev/learn/performance/", type: "Tutorial" }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Developer Portfolio Website",
        description: "Create a fast, responsive, glassmorphic portfolio displaying your coding projects, resume, and skills.",
        difficulty: "Beginner",
        skills: ["HTML5", "CSS3", "JavaScript", "Git"],
        hours: 15,
        steps: [
          "Design a structural mockup with layout headers, hero section, skill cards, and a contact form.",
          "Write clean semantic HTML tags and style it with flexbox/grid layout and dark theme CSS custom variables.",
          "Add dynamic interactive details like a dark-mode switcher and contact form inputs logging.",
          "Commit repository to GitHub and publish it using GitHub Pages or Vercel."
        ]
      },
      {
        name: "Interactive Task Kanban Board",
        description: "Build a drag-and-drop workspace task tracker similar to Trello, preserving tasks locally.",
        difficulty: "Intermediate",
        skills: ["JavaScript", "TypeScript", "React", "TailwindCSS"],
        hours: 30,
        steps: [
          "Set up a TypeScript React environment using Vite and TailwindCSS.",
          "Define local state structures for columns (To-Do, In-Progress, Completed) and task objects.",
          "Integrate drag-and-drop library (like @hello-pangea/dnd) or write custom HTML5 Drag & Drop handlers.",
          "Implement task creation, editing, color label assignment, and save changes to localStorage."
        ]
      },
      {
        name: "Collaborative SaaS Project Hub",
        description: "Construct a full-featured dashboard that calls mock APIs, renders charts, and lets users search, filter, and export tasks.",
        difficulty: "Advanced",
        skills: ["React", "TypeScript", "Next.js", "TailwindCSS", "REST APIs"],
        hours: 45,
        steps: [
          "Create a Next.js App Router workspace with server and client components.",
          "Integrate visual dashboard charts (Recharts or Chart.js) visualizing mock sprint metrics.",
          "Implement server-side search querying and multi-tag filtering with URL state synchronization.",
          "Optimize SEO metadata and build production bundle, testing responsiveness on mobile devices."
        ]
      }
    ]
  },

  "backend": {
    title: "Backend Software Engineer",
    description: "Design and build server-side application logic, database schemas, secure REST/GraphQL APIs, and scale backend architectures.",
    skills: ["Node.js", "Express.js", "Python", "SQL", "PostgreSQL", "MongoDB", "Redis", "REST APIs", "Docker", "Git", "System Design"],
    phases: [
      {
        name: "Phase 1: Language Proficiency & API Basics",
        description: "Choose a backend language, write basic scripts, and build simple HTTP routing databases.",
        topics: [
          {
            id: "be_lang",
            name: "Backend Programming: Node.js (or Python)",
            hours: 40,
            skills: ["Node.js", "Python"],
            description: "Understand package managers (NPM/PIP), asynchronous execution loop, filesystem operations, and HTTP modules.",
            resources: [
              { name: "Node.js Guide - Node.dev", url: "https://nodejs.dev/en/learn/", type: "Docs" },
              { name: "Python for Beginners", url: "https://www.youtube.com/watch?v=kqtD5eraMx8", type: "Video" }
            ]
          },
          {
            id: "be_express",
            name: "Express.js (Node) or FastAPI (Python)",
            hours: 35,
            skills: ["Express.js", "FastAPI"],
            description: "Build robust routers, handle requests/responses, request validation middleware, status codes, and error handlers.",
            resources: [
              { name: "Express Official Getting Started", url: "https://expressjs.com/en/starter/installing.html", type: "Docs" },
              { name: "FastAPI Tutorial", url: "https://fastapi.tiangolo.com/tutorial/", type: "Tutorial" }
            ]
          },
          {
            id: "be_sql",
            name: "Relational Databases & SQL Basics",
            hours: 30,
            skills: ["SQL", "PostgreSQL"],
            description: "Learn database schemas, tables, relationships (1-to-many, many-to-many), JOIN queries, indexes, and write raw SQL.",
            resources: [
              { name: "SQLBolt - Interactive SQL", url: "https://sqlbolt.com/", type: "Interactive" },
              { name: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "Docs" }
            ]
          }
        ]
      },
      {
        name: "Phase 2: Database ORMs, Security & Authentications",
        description: "Secure APIs with JWT, model database relationships with Object-Relational Mappers (ORMs), and cache data.",
        topics: [
          {
            id: "be_orm",
            name: "Database ORMs & Query Builders",
            hours: 25,
            skills: ["Prisma", "MongoDB", "Mongoose"],
            description: "Implement Prisma or Sequelize for relational databases, or learn MongoDB & Mongoose for document-driven structures.",
            resources: [
              { name: "Prisma Quickstart Guide", url: "https://www.prisma.io/docs/getting-started", type: "Docs" },
              { name: "MongoDB University Courses", url: "https://learn.mongodb.com/", type: "Interactive" }
            ]
          },
          {
            id: "be_auth",
            name: "Authentication & Cryptography",
            hours: 25,
            skills: ["REST APIs", "Cryptography"],
            description: "Implement user signup, hashing passwords securely using bcrypt, JSON Web Tokens (JWT) for user sessions, and role authorization.",
            resources: [
              { name: "JSON Web Token Introduction", url: "https://jwt.io/introduction", type: "Docs" }
            ]
          },
          {
            id: "be_caching",
            name: "Caching & Sessions with Redis",
            hours: 15,
            skills: ["Redis"],
            description: "Implement key-value stores in Redis, learn caching patterns, database performance acceleration, and rate-limiting middleware.",
            resources: [
              { name: "Redis University: Caching Course", url: "https://university.redis.com/courses/ru101/", type: "Tutorial" }
            ]
          }
        ]
      },
      {
        name: "Phase 3: Deployment, Scaling & System Design",
        description: "Deploy backends in containers, design microservices, and configure continuous integrations.",
        topics: [
          {
            id: "be_docker",
            name: "Docker Containers",
            hours: 20,
            skills: ["Docker"],
            description: "Create Dockerfiles, package microservices, configure container volumes, network ports, and use Docker Compose for local environments.",
            resources: [
              { name: "Docker Curriculum Tutorial", url: "https://docker-curriculum.com/", type: "Tutorial" }
            ]
          },
          {
            id: "be_sysdesign",
            name: "System Design & Architecture Patterns",
            hours: 35,
            skills: ["System Design"],
            description: "Learn horizontal vs vertical scaling, load balancers, database replication, message queues (RabbitMQ/Kafka), and REST vs GraphQL.",
            resources: [
              { name: "ByteByteGo System Design primer", url: "https://bytebytego.com/", type: "Tutorial" },
              { name: "System Design Primer Repository", url: "https://github.com/donnemartin/system-design-primer", type: "Docs" }
            ]
          },
          {
            id: "be_cicd",
            name: "CI/CD & Server Deployment",
            hours: 20,
            skills: ["CI/CD (GitHub Actions/Jenkins)", "AWS"],
            description: "Deploy Node or Python servers on cloud machines (Render, AWS EC2, DigitalOcean), set up automated testing scripts using GitHub Actions.",
            resources: [
              { name: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions", type: "Docs" }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Command Line E-Commerce Interface",
        description: "Create a CLI script that connects to a database, letting users view products, add to carts, and issue invoices.",
        difficulty: "Beginner",
        skills: ["Node.js", "SQL", "SQLite", "Git"],
        hours: 20,
        steps: [
          "Initialize a Node.js project and setup SQLite database table schemas for users, products, and carts.",
          "Build CLI prompts using packages like 'inquirer' or raw readline terminal interfaces.",
          "Write seed scripts to pre-fill products and query functions using SQL queries.",
          "Run local assertions checking inventory updates when simulated checkouts occur."
        ]
      },
      {
        name: "Secure Blog CMS API",
        description: "Develop a REST API with signup/login, multi-role publishing (author, editor, user), and rich text post filtering.",
        difficulty: "Intermediate",
        skills: ["Express.js", "PostgreSQL", "Prisma", "REST APIs", "Cryptography"],
        hours: 35,
        steps: [
          "Design entity-relation diagram for Users, Posts, and Categories using Prisma Schema.",
          "Write validation endpoints using 'joi' or 'zod' schemas checking user input properties.",
          "Implement bcrypt password hashing and middleware interceptors verifying JWT authorizations on update requests.",
          "Test API response codes, body schemas, and errors using Postman collections."
        ]
      },
      {
        name: "Scalable Chat Server with Message Broker",
        description: "Design a web-sockets chat system featuring group rooms, active status indicators, and background chat history storage.",
        difficulty: "Advanced",
        skills: ["Node.js", "MongoDB", "Redis", "Docker", "System Design"],
        hours: 50,
        steps: [
          "Implement websocket communication pathways with Socket.io on Node.js.",
          "Utilize Redis Pub/Sub channels to sync chat messages across multi-instance server deployments.",
          "Create compose docker configurations linking Node servers, Mongo database shards, and Redis instances.",
          "Run horizontal container replicas and test latency using websocket benchmark engines."
        ]
      }
    ]
  },

  "fullstack": {
    title: "Full Stack Engineer",
    description: "Master both client-side and server-side web development to build, test, secure, and deploy complete applications.",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Docker", "Git", "REST APIs"],
    phases: [
      {
        name: "Phase 1: Full Stack Foundations",
        description: "Gain strong proficiency in client styling, core javascript programming, and building basic HTTP server backends.",
        topics: [
          {
            id: "fs_web_basics",
            name: "HTML, CSS & Javascript basics",
            hours: 50,
            skills: ["HTML5", "CSS3", "JavaScript"],
            description: "Learn web basics, styling grids, basic DOM events, and basic async functions in JavaScript.",
            resources: [{ name: "MDN Web Basics", url: "https://developer.mozilla.org/en-US/docs/Learn", type: "Docs" }]
          },
          {
            id: "fs_git",
            name: "Git, GitHub & Version Controls",
            hours: 10,
            skills: ["Git", "GitHub"],
            description: "Implement version tracking, code commits, branch commands, and merging protocols.",
            resources: [{ name: "Git Guide", url: "https://git-scm.com/docs", type: "Docs" }]
          },
          {
            id: "fs_node_basic",
            name: "Node.js & Express API Foundations",
            hours: 35,
            skills: ["Node.js", "Express.js"],
            description: "Build local development environments, handle JSON payloads, route queries, and handle error catchers.",
            resources: [{ name: "NodeJS Academy", url: "https://nodejs.org/en/learn", type: "Docs" }]
          }
        ]
      },
      {
        name: "Phase 2: Database Modeling & Client Frameworks",
        description: "Connect APIs with active databases, design interfaces with modern frameworks, and manage state.",
        topics: [
          {
            id: "fs_react",
            name: "React & Client Interfaces",
            hours: 50,
            skills: ["React", "TypeScript"],
            description: "Create stateful layouts, load API data, utilize typescript schemas, and structure user interface models.",
            resources: [{ name: "React Tutorials", url: "https://react.dev/learn", type: "Docs" }]
          },
          {
            id: "fs_db_integration",
            name: "Relational & NoSQL Database Integration",
            hours: 40,
            skills: ["PostgreSQL", "MongoDB"],
            description: "Understand databases structure, relational connections, schemas validation, indexes, and queries formatting.",
            resources: [{ name: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "Tutorial" }]
          },
          {
            id: "fs_auth_sec",
            name: "Security, Session Logs & Authentication",
            hours: 30,
            skills: ["REST APIs", "Cryptography"],
            description: "Enforce JSON web tokens credentials, implement secure signup hash scripts, and configure CORS policies.",
            resources: [{ name: "OWASP Cheat Sheet", url: "https://cheatsheetseries.owasp.org/", type: "Docs" }]
          }
        ]
      },
      {
        name: "Phase 3: Production Deployments & Scaling",
        description: "Pack systems in containers, build cloud deployments, and optimize performance.",
        topics: [
          {
            id: "fs_docker",
            name: "Docker Containerization",
            hours: 20,
            skills: ["Docker"],
            description: "Create Dockerfiles, package systems, mount storage volumes, and bind communication ports.",
            resources: [{ name: "Docker Get Started", url: "https://docs.docker.com/get-started/", type: "Docs" }]
          },
          {
            id: "fs_devops",
            name: "CI/CD & Cloud Infrastructure",
            hours: 35,
            skills: ["AWS", "CI/CD (GitHub Actions/Jenkins)"],
            description: "Integrate continuous testing builds, deploy databases, and set up cloud instances.",
            resources: [{ name: "AWS Training & Certification", url: "https://aws.amazon.com/training/", type: "Tutorial" }]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Personal Budgeting app",
        description: "A tracking system that records income and expenses, categorizes costs, and stores logs in local DB.",
        difficulty: "Beginner",
        skills: ["HTML5", "CSS3", "JavaScript", "SQLite"],
        hours: 25,
        steps: [
          "Create responsive data entry cards taking numerical amounts and categories.",
          "Write SQLite schema table logging timestamps, values, descriptions, and categories.",
          "Add scripts displaying total expenditures summaries and basic filter sliders.",
          "Verify calculations logic handling negative inputs or empty descriptions."
        ]
      },
      {
        name: "E-Learning Class Manager",
        description: "Build a portal where teachers can upload tasks, students can enroll in courses and check off tasks.",
        difficulty: "Intermediate",
        skills: ["React", "Express.js", "MongoDB", "TypeScript", "REST APIs"],
        hours: 45,
        steps: [
          "Scaffold client modules displaying course details, card layouts, and progress bars.",
          "Structure backend API paths adding, listing, and updating user enrollment states.",
          "Enforce validation ensuring standard students cannot access teacher upload endpoints.",
          "Implement file uploads or link attachments for learning materials."
        ]
      },
      {
        name: "Real-time SaaS Collaborative Whiteboard",
        description: "Construct a multi-user canvas drawing and listing space with active sessions, saving progress globally.",
        difficulty: "Advanced",
        skills: ["React", "Node.js", "Redis", "Docker", "AWS"],
        hours: 60,
        steps: [
          "Build interactive HTML5 Canvas board writing coordinate points in responsive scales.",
          "Sync painting tracks globally via high-speed WebSockets and Redis channels.",
          "Configure cloud deploy containers serving static bundle elements and websocket nodes.",
          "Implement workspace PDF exports or images rendering pipelines."
        ]
      }
    ]
  },

  "machine-learning": {
    title: "Machine Learning Engineer",
    description: "Design predictive models, train neural networks, process unstructured datasets, and package ML systems into deployable microservices.",
    skills: ["Python", "SQL", "Pandas", "NumPy", "Scikit-Learn", "TensorFlow", "PyTorch", "MLOps", "Statistics", "Linear Algebra", "Git"],
    phases: [
      {
        name: "Phase 1: Math Foundations, Python & Data Wrangling",
        description: "Learn core ML programming, descriptive statistics, linear algebra foundations, and data processing.",
        topics: [
          {
            id: "ml_math",
            name: "Math & Statistics for ML",
            hours: 35,
            skills: ["Statistics", "Linear Algebra", "Calculus", "Probability"],
            description: "Understand vectors, matrices, eigenvalues, gradients, probability distributions, hypothesis testing, and regression analysis.",
            resources: [
              { name: "Khan Academy Linear Algebra", url: "https://www.khanacademy.org/math/linear-algebra", type: "Interactive" },
              { name: "3Blue1Brown Essence of Calculus", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", type: "Video" }
            ]
          },
          {
            id: "ml_python",
            name: "Python Scientific Stack (NumPy, Pandas, Matplotlib)",
            hours: 30,
            skills: ["Python", "Pandas", "NumPy"],
            description: "Perform matrix manipulations, clean datasets, handle missing values, merge files, and plot histograms.",
            resources: [
              { name: "Kaggle Learn Pandas", url: "https://www.kaggle.com/learn/pandas", type: "Interactive" }
            ]
          },
          {
            id: "ml_scikit",
            name: "Classical ML with Scikit-Learn",
            hours: 45,
            skills: ["Scikit-Learn"],
            description: "Implement supervised learning (linear/logistic regression, decision trees, random forests, SVMs) and unsupervised methods (K-means, PCA).",
            resources: [
              { name: "Scikit-Learn Documentation Tutorials", url: "https://scikit-learn.org/stable/tutorial/index.html", type: "Docs" }
            ]
          }
        ]
      },
      {
        name: "Phase 2: Deep Learning, NLP & Computer Vision",
        description: "Build artificial neural networks, train image classifiers, and process text sequence inputs.",
        topics: [
          {
            id: "ml_pytorch",
            name: "Deep Learning Foundations (PyTorch or TensorFlow)",
            hours: 55,
            skills: ["PyTorch", "TensorFlow"],
            description: "Understand neural networks, backpropagation, activation functions, optimizers (Adam/SGD), and loss functions.",
            resources: [
              { name: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/", type: "Tutorial" },
              { name: "Fast.ai Deep Learning Course", url: "https://course.fast.ai/", type: "Video" }
            ]
          },
          {
            id: "ml_nlp_cv",
            name: "NLP & Computer Vision Networks",
            hours: 40,
            skills: ["NLP", "Computer Vision"],
            description: "Build Convolutional Neural Networks (CNNs) for images; build Recurrent Neural Networks (RNNs) and Transformers for text analysis.",
            resources: [
              { name: "Stanford CS231n Computer Vision", url: "http://cs231n.stanford.edu/", type: "Docs" }
            ]
          },
          {
            id: "ml_llms",
            name: "Modern LLMs & Prompt Engineering",
            hours: 25,
            skills: ["LLMs & Prompt Engineering", "Hugging Face"],
            description: "Understand Transformer models, fine-tune models using Hugging Face datasets, build Retrieval-Augmented Generation (RAG) pipelines.",
            resources: [
              { name: "Hugging Face Course", url: "https://huggingface.co/learn", type: "Tutorial" }
            ]
          }
        ]
      },
      {
        name: "Phase 3: MLOps, Deployments & Data Pipelines",
        description: "Standardize code pipelines, version datasets, and serve models via high-speed API endpoints.",
        topics: [
          {
            id: "ml_pipelines",
            name: "Feature Engineering & Data Pipelines",
            hours: 20,
            skills: ["Data Pipelines (Airflow)", "SQL"],
            description: "Set up automated ETL data ingestion scripts, utilize orchestrators like Apache Airflow, and extract database values with complex SQL schemas.",
            resources: [
              { name: "Apache Airflow Tutorial", url: "https://airflow.apache.org/docs/apache-airflow/stable/start.html", type: "Docs" }
            ]
          },
          {
            id: "ml_ops",
            name: "MLOps: Model Deployment & Tracking",
            hours: 35,
            skills: ["MLOps", "Docker", "AWS"],
            description: "Containerize model weights with Docker, serve model endpoints using FastAPI, track training experiments with MLflow, and deploy on AWS SageMaker.",
            resources: [
              { name: "Made With ML MLOps course", url: "https://madewithml.com/", type: "Interactive" }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Real Estate Price Predictor",
        description: "Analyze housing datasets, perform feature scaling, train a regression ensemble, and evaluate metrics like RMSE.",
        difficulty: "Beginner",
        skills: ["Python", "Pandas", "Scikit-Learn", "Matplotlib"],
        hours: 20,
        steps: [
          "Import housing data, remove null inputs, and perform one-hot encoding on categorical variables.",
          "Split data into train/test sets and write visualization scatterplots showing coordinate pricing densities.",
          "Train linear regression and random forest models; measure test predictions using R-squared and MSE.",
          "Expose model predictions locally via command-line arguments."
        ]
      },
      {
        name: "Autonomous Plant Disease Classifier",
        description: "Train a Deep Convolutional Network (CNN) to classify leaves images into healthy/diseased categories.",
        difficulty: "Intermediate",
        skills: ["Python", "PyTorch", "Computer Vision", "TensorFlow"],
        hours: 40,
        steps: [
          "Collect plant leaf images and apply augmentations (rotations, resizing, color jitters) using torchvision.",
          "Instantiate a pre-trained ResNet model, freeze base layers, and modify output classes.",
          "Train network checking training/validation loss curves to catch overfitting.",
          "Build a simple Gradio web application where users drag-and-drop leaves to get model predictions."
        ]
      },
      {
        name: "RAG-based Document Q&A Assistant",
        description: "Build an API system that loads corporate PDF documents, splits text into embeddings, and queries them with LLMs.",
        difficulty: "Advanced",
        skills: ["Python", "LLMs & Prompt Engineering", "Hugging Face", "FastAPI", "Docker"],
        hours: 50,
        steps: [
          "Extract textual content from PDF files and slice sentences using LangChain recursive characters splitting.",
          "Generate document vectors using SentenceTransformers and index them in Chroma or Pinecone vector DB.",
          "Set up retrieval scripts searching vector databases and append matches into system prompt templates.",
          "Wrap the chatbot pipeline in a FastAPI backend and package the dependencies inside Docker containers."
        ]
      }
    ]
  },

  "data-science": {
    title: "Data Scientist",
    description: "Analyze complex business datasets, design hypothesis tests (A/B testing), construct statistical models, and build decision-support tools.",
    skills: ["Python", "SQL", "Pandas", "NumPy", "Statistics", "Data Cleaning", "Tableau", "Matplotlib", "Seaborn", "A/B Testing", "Git"],
    phases: [
      {
        name: "Phase 1: SQL Queries, Python & Statistical Foundations",
        description: "Formulate analytical database queries, use pandas for formatting data, and apply basic statistics.",
        topics: [
          {
            id: "ds_sql",
            name: "Advanced SQL for Data Analytics",
            hours: 30,
            skills: ["SQL"],
            description: "Write aggregates, window functions, Subqueries, CTEs, self-joins, and optimize query speed.",
            resources: [{ name: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/", type: "Tutorial" }]
          },
          {
            id: "ds_stats",
            name: "Descriptive & Inferential Statistics",
            hours: 30,
            skills: ["Statistics"],
            description: "Understand variance, correlation, Z-scores, normal distributions, central limit theorem, and confidence intervals.",
            resources: [{ name: "OpenIntro Statistics", url: "https://www.openintro.org/book/os/", type: "Book" }]
          },
          {
            id: "ds_python",
            name: "Python Data Processing & Viz",
            hours: 30,
            skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
            description: "Wrangle structured tables using Pandas, clean null entries, and plot charts using Seaborn.",
            resources: [{ name: "Pandas Tutorial on Kaggle", url: "https://www.kaggle.com/learn/pandas", type: "Interactive" }]
          }
        ]
      },
      {
        name: "Phase 2: Modeling, Hypothesis Tests & Business Intel",
        description: "Build predictive regression structures, run statistical tests, and design dynamic business dashboards.",
        topics: [
          {
            id: "ds_modeling",
            name: "Predictive Statistical Modeling",
            hours: 40,
            skills: ["Scikit-Learn"],
            description: "Implement linear/logistic regression, time-series forecasting, cluster divisions, and evaluate classification boundaries.",
            resources: [{ name: "Introduction to Statistical Learning", url: "https://www.statlearning.com/", type: "Book" }]
          },
          {
            id: "ds_abtest",
            name: "Hypothesis Testing & A/B Testing",
            hours: 25,
            skills: ["A/B Testing", "Statistics"],
            description: "Design control and experiment groups, calculate sample sizes, verify p-values, and avoid common testing errors.",
            resources: [{ name: "A/B Testing Guide by Udacity", url: "https://www.udacity.com/course/ab-testing--ud257", type: "Video" }]
          },
          {
            id: "ds_bi",
            name: "BI Dashboards: Tableau & Power BI",
            hours: 25,
            skills: ["Tableau", "Power BI"],
            description: "Set up relational database connections, design charts, build KPI dashboards, and structure layout metrics.",
            resources: [{ name: "Tableau training videos", url: "https://www.tableau.com/learn/training", type: "Video" }]
          }
        ]
      },
      {
        name: "Phase 3: Big Data, ETL Pipelines & Communication",
        description: "Handle large database clusters, build data extraction scripts, and present business insights.",
        topics: [
          {
            id: "ds_bigdata",
            name: "Big Data Processing (Spark/PySpark)",
            hours: 30,
            skills: ["SQL"],
            description: "Understand map-reduce paradigms, operate RDDs, handle Spark SQL queries, and clean large datasets.",
            resources: [{ name: "PySpark Tutorial", url: "https://spark.apache.org/docs/latest/api/python/index.html", type: "Docs" }]
          },
          {
            id: "ds_etl",
            name: "ETL Pipeline Ingestions",
            hours: 20,
            skills: ["Data Cleaning"],
            description: "Write data cron jobs, clean database imports, schema normalization, and automate metrics generation.",
            resources: [{ name: "ETL best practices guide", url: "https://www.guru99.com/etl-tutorials.html", type: "Tutorial" }]
          }
        ]
      }
    ],
    projects: [
      {
        name: "E-Commerce User Retention Report",
        description: "Analyze client logins, compute cohort retention rates, plot monthly curves, and pinpoint high-drop zones.",
        difficulty: "Beginner",
        skills: ["Python", "Pandas", "Matplotlib", "Seaborn"],
        hours: 18,
        steps: [
          "Import transaction logs and parse dates into monthly cohort groups.",
          "Write aggregation tables charting the percentage of returning buyers each month.",
          "Plot a visual cohort heatmap utilizing Seaborn.",
          "Document business recommendations addressing customer drops."
        ]
      },
      {
        name: "Marketing Experiment A/B Test Review",
        description: "Verify if a new homepage layout drives higher checkouts by analyzing test data.",
        difficulty: "Intermediate",
        skills: ["Python", "Statistics", "A/B Testing"],
        hours: 25,
        steps: [
          "Conduct sample sizing calculations checking baseline conversion variance.",
          "Examine data files checking randomization distributions across A/B test groups.",
          "Run two-sample t-tests and compute p-values to determine statistical significance.",
          "Write a notebook explaining statistical power and potential testing errors."
        ]
      },
      {
        name: "Company Revenue Predictions Platform",
        description: "Construct interactive BI dashboard showcasing revenue charts, historical performance, and forecasts.",
        difficulty: "Advanced",
        skills: ["SQL", "Tableau", "Python", "Scikit-Learn"],
        hours: 45,
        steps: [
          "Wrangle historical sales data and write SQL transformations formatting monthly trends.",
          "Train time-series forecasting algorithms (Prophet or ARIMA) predicting future sales numbers.",
          "Upload predictions into database tables and configure active connections in Tableau.",
          "Build an interactive executive summary dashboard with adjustable forecasts."
        ]
      }
    ]
  },

  "devops": {
    title: "DevOps & Cloud Engineer",
    description: "Manage system infrastructure, build automated CI/CD pipelines, configure cloud platforms, monitor containers, and keep deployments secure.",
    skills: ["Linux Command Line", "Docker", "Kubernetes", "AWS", "Terraform", "CI/CD (GitHub Actions/Jenkins)", "Nginx", "Git", "GitHub", "Ansible"],
    phases: [
      {
        name: "Phase 1: Linux Administration & Network Basics",
        description: "Gain strong mastery over command lines, bash scripting, basic routing protocols, and web server configurations.",
        topics: [
          {
            id: "do_linux",
            name: "Linux Systems & Bash Scripting",
            hours: 30,
            skills: ["Linux Command Line"],
            description: "Understand user groups, permissions (chmod), processes management, cron jobs, environment configs, and write bash script filters.",
            resources: [{ name: "Linux Journey", url: "https://linuxjourney.com/", type: "Interactive" }]
          },
          {
            id: "do_network",
            name: "Networking & Web Servers (Nginx)",
            hours: 20,
            skills: ["Nginx"],
            description: "Learn TCP/IP layers, DNS configuration, SSL/TLS handshakes, load balancing rules, reverse proxy settings, and edit server configs.",
            resources: [{ name: "Nginx Beginners Guide", url: "https://nginx.org/en/docs/beginners_guide.html", type: "Docs" }]
          },
          {
            id: "do_git_work",
            name: "Git Workflows & Collaborative Branching",
            hours: 15,
            skills: ["Git", "GitHub"],
            description: "Implement cherry-picks, rebase features, branch rules configurations, and pull requests actions.",
            resources: [{ name: "Pro Git Book", url: "https://git-scm.com/book/en/v2", type: "Book" }]
          }
        ]
      },
      {
        name: "Phase 2: Containers, Orchestrators & Automation",
        description: "Package servers inside micro containers, coordinate clusters using Kubernetes, and build automated deployments.",
        topics: [
          {
            id: "do_docker",
            name: "Docker Containerization",
            hours: 30,
            skills: ["Docker"],
            description: "Create optimized Dockerfiles, manage image registries, mount data directories, expose ports, and use Docker Compose.",
            resources: [{ name: "Docker Tutorial for Beginners", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo", type: "Video" }]
          },
          {
            id: "do_k8s",
            name: "Kubernetes Orchestration",
            hours: 45,
            skills: ["Kubernetes"],
            description: "Understand Pods, Services, Deployments, ConfigMaps, Ingress, persistent volumes, and manage local clusters (Minikube).",
            resources: [{ name: "Kubernetes Basics", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/", type: "Interactive" }]
          },
          {
            id: "do_cicd",
            name: "Automated CI/CD Pipelines",
            hours: 30,
            skills: ["CI/CD (GitHub Actions/Jenkins)"],
            description: "Configure code runners, trigger build processes on pushes, run testing hooks automatically, and push images to registries.",
            resources: [{ name: "GitHub Actions Tutorials", url: "https://docs.github.com/en/actions", type: "Docs" }]
          }
        ]
      },
      {
        name: "Phase 3: Infrastructure as Code (IaC) & Monitoring",
        description: "Provision cloud infrastructure programmatically using Terraform, and monitor performance metrics.",
        topics: [
          {
            id: "do_aws",
            name: "Cloud Architectures (AWS or GCP)",
            hours: 35,
            skills: ["AWS"],
            description: "Configure VPC networks, EC2 instances, S3 storage buckets, IAM permissions, database instances, and auto-scaling rules.",
            resources: [{ name: "AWS Developer Center", url: "https://developer.aws/", type: "Docs" }]
          },
          {
            id: "do_terraform",
            name: "Infrastructure as Code with Terraform",
            hours: 30,
            skills: ["Terraform", "Ansible"],
            description: "Write declarative configuration files, manage state logs, run plan provisions, and automate server setup with Ansible.",
            resources: [{ name: "HashiCorp Learn Terraform", url: "https://developer.hashicorp.com/terraform/tutorials", type: "Interactive" }]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Dockerized Multi-Container Application",
        description: "Build a deployment package linking an API backend, a client web application, and a PostgreSQL database.",
        difficulty: "Beginner",
        skills: ["Docker", "Linux Command Line", "Git"],
        hours: 15,
        steps: [
          "Write multi-stage Dockerfiles optimizing output sizes.",
          "Configure docker-compose configurations managing environment keys, network mappings, and databases mounts.",
          "Write bash entrypoints confirming db availability before launching API routines.",
          "Verify configuration settings by running containers on local machines."
        ]
      },
      {
        name: "Automated CI/CD Deployment Flow",
        description: "Create a pipeline that triggers tests on commit, builds Docker images, and deploys to a staging server.",
        difficulty: "Intermediate",
        skills: ["Git", "CI/CD (GitHub Actions/Jenkins)", "Docker", "Nginx"],
        hours: 30,
        steps: [
          "Write a pipeline YAML script configuring build agents.",
          "Set up automated build tests running testing assertions.",
          "Authenticate with Docker Hub registry using repository secrets keys.",
          "Configure webhooks executing container pulls on production hosting boxes."
        ]
      },
      {
        name: "Highly Available AWS Cluster via Terraform",
        description: "Deploy a load-balanced, auto-scaling web application cluster across multiple zones using Terraform.",
        difficulty: "Advanced",
        skills: ["AWS", "Terraform", "Kubernetes", "Nginx"],
        hours: 50,
        steps: [
          "Write Terraform resource files declaring subnets, routing hubs, and VPC boundaries.",
          "Define autoscaling groups targeting server CPU usage metrics.",
          "Deploy application pods in Kubernetes, configuring ingress routing rules.",
          "Run performance load testing confirming system autoscaling handles traffic spikes."
        ]
      }
    ]
  },

  "cybersecurity": {
    title: "Cybersecurity Analyst",
    description: "Secure digital infrastructure, perform penetration testing, analyze network traffic logs, and design defense systems against digital threats.",
    skills: ["Network Security", "Cryptography", "Penetration Testing", "Wireshark", "Metasploit", "SIEM Tools (Splunk)", "Linux Hardening", "OWASP Top 10", "Incident Response"],
    phases: [
      {
        name: "Phase 1: Networking, Security Basics & Hardening",
        description: "Understand transport protocols, network infrastructure, and hardening operating systems.",
        topics: [
          {
            id: "sec_net",
            name: "Networking Protocols & Wireshark",
            hours: 35,
            skills: ["Network Security", "Wireshark"],
            description: "Understand TCP/IP, IP routing, subnet masks, DNS, firewalls, and capture packets using Wireshark.",
            resources: [{ name: "Wireshark user guide", url: "https://www.wireshark.org/docs/wsug_html/", type: "Docs" }]
          },
          {
            id: "sec_hard",
            name: "OS Hardening & Linux Security",
            hours: 25,
            skills: ["Linux Hardening"],
            description: "Configure user authentication profiles, firewall rules, restrict ports, configure SSH security keys, and manage logs.",
            resources: [{ name: "Linux Hardening checklist", url: "https://www.sans.org/blog/linux-hardening-cheat-sheet/", type: "Tutorial" }]
          }
        ]
      },
      {
        name: "Phase 2: Vulnerabilities, Web App Security & Pentesting",
        description: "Analyze code vulnerabilities, identify exploit vectors, and run security assessments.",
        topics: [
          {
            id: "sec_owasp",
            name: "OWASP Top 10 & Web App Audits",
            hours: 30,
            skills: ["OWASP Top 10"],
            description: "Identify SQL injections, Cross-Site Scripting (XSS), cross-site forgery, broken auth schemas, and verify mitigations.",
            resources: [{ name: "OWASP Foundation Top 10", url: "https://owasp.org/www-project-top-ten/", type: "Docs" }]
          },
          {
            id: "sec_pentest",
            name: "Penetration Testing & Metasploit",
            hours: 45,
            skills: ["Penetration Testing", "Metasploit"],
            description: "Learn vulnerability scanning, run scanning tasks with Nmap, execute exploits with Metasploit, and document findings.",
            resources: [{ name: "TryHackMe security rooms", url: "https://tryhackme.com/", type: "Interactive" }]
          }
        ]
      },
      {
        name: "Phase 3: Threat Hunting, Incident Response & Cryptography",
        description: "Monitor system logs, manage security events, and apply data encryption.",
        topics: [
          {
            id: "sec_siem",
            name: "Log Monitoring & SIEM Tools",
            hours: 30,
            skills: ["SIEM Tools (Splunk)"],
            description: "Aggregate system logs, configure dashboards using Splunk, analyze anomaly alerts, and trace malicious entries.",
            resources: [{ name: "Splunk Free training", url: "https://www.splunk.com/en_us/training/free-courses/overview.html", type: "Video" }]
          },
          {
            id: "sec_crypto",
            name: "Applied Cryptography & SSL",
            hours: 20,
            skills: ["Cryptography"],
            description: "Understand asymmetric vs symmetric encryption, hashing algorithms, digital certificates, and secure key exchanges.",
            resources: [{ name: "Practical Cryptography guide", url: "https://cryptobook.nakov.com/", type: "Book" }]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Isolated Home Network Security Audit",
        description: "Scan local networks for open ports, run security checks, identify vulnerable endpoints, and audit firewalls.",
        difficulty: "Beginner",
        skills: ["Network Security", "Wireshark"],
        hours: 15,
        steps: [
          "Deploy a local network checking connected hosts using Nmap scans.",
          "Filter packet capture traces in Wireshark identifying unencrypted logins.",
          "Audit router settings disabling old ports and insecure connections.",
          "Write a checklist detailing local device security recommendations."
        ]
      },
      {
        name: "Web Application Pen-testing Report",
        description: "Run vulnerability assessments on a mock-vulnerable app (like DVWA), exploiting vulnerabilities and detailing fixes.",
        difficulty: "Intermediate",
        skills: ["Penetration Testing", "OWASP Top 10", "Metasploit"],
        hours: 30,
        steps: [
          "Deploy a local DVWA container inside virtual networks.",
          "Perform SQL injections extracting mock tables and inject cross-site scripting alerts.",
          "Execute automated scans identifying weak authorization keys.",
          "Compile a vulnerability audit report detailing severity levels and code remediations."
        ]
      },
      {
        name: "Incident Analysis Log Lab",
        description: "Investigate mock server breach logs inside Splunk to identify attack patterns and write mitigation scripts.",
        difficulty: "Advanced",
        skills: ["SIEM Tools (Splunk)", "Linux Hardening", "Incident Response"],
        hours: 45,
        steps: [
          "Load suspicious server logs into Splunk databases.",
          "Write search queries mapping attack paths and pinpointing initial intrusion IPs.",
          "Create a timeline charting brute-force logins and system modifications.",
          "Draft an incident response plan and configure firewall rules blocking matching traffic signatures."
        ]
      }
    ]
  },

  "data-analyst": {
    title: "Data Analyst",
    description: "Analyze datasets, build business dashboards, clean spreadsheet tables, and compile executive reports.",
    skills: ["Excel", "SQL", "Python", "Tableau", "Power BI", "Data Cleaning", "Statistics"],
    phases: [
      {
        name: "Phase 1: Spreadsheets & SQL Basics",
        description: "Clean data using spreadsheets, write analytical SQL statements, and structure metrics.",
        topics: [
          {
            id: "da_excel",
            name: "Spreadsheet Analytics (Excel/Google Sheets)",
            hours: 25,
            skills: ["Excel"],
            description: "Learn VLOOKUP/XLOOKUP, index-match functions, logic statements, pivot tables, and create charts.",
            resources: [{ name: "Chandoo Excel tutorials", url: "https://chandoo.org/wp/excel-tutorial/", type: "Tutorial" }]
          },
          {
            id: "da_sql",
            name: "SQL Queries & Aggregations",
            hours: 35,
            skills: ["SQL"],
            description: "Write basic SELECT queries, filter records, joins, group data, and sort columns.",
            resources: [{ name: "W3Schools SQL Tutorial", url: "https://www.w3schools.com/sql/", type: "Interactive" }]
          }
        ]
      },
      {
        name: "Phase 2: BI Dashboards & Python Wrangling",
        description: "Design interactive visual panels and automate data operations with basic Python.",
        topics: [
          {
            id: "da_bi",
            name: "Business Intelligence dashboards (Power BI / Tableau)",
            hours: 35,
            skills: ["Power BI", "Tableau"],
            description: "Import tables, model schemas, write DAX calculations (Power BI), configure interactive filters, and publish dashboards.",
            resources: [{ name: "Microsoft Power BI learn catalog", url: "https://learn.microsoft.com/en-us/power-bi/", type: "Docs" }]
          },
          {
            id: "da_python",
            name: "Python Foundations & Pandas basics",
            hours: 30,
            skills: ["Python", "Pandas"],
            description: "Learn basic scripting, import tables using Pandas, filter records, and export reports.",
            resources: [{ name: "Kaggle Python course", url: "https://www.kaggle.com/learn/python", type: "Interactive" }]
          }
        ]
      },
      {
        name: "Phase 3: Statistics, Reporting & Presentation",
        description: "Run statistical calculations, summarize insights, and compile business decks.",
        topics: [
          {
            id: "da_stats",
            name: "Applied Statistics for Data Analytics",
            hours: 20,
            skills: ["Statistics"],
            description: "Understand averages, dispersion metrics, probability math, and basic correlations.",
            resources: [{ name: "StatQuest with Josh Starmer", url: "https://www.youtube.com/@statquest", type: "Video" }]
          },
          {
            id: "da_reporting",
            name: "Data Reporting & Storytelling",
            hours: 15,
            skills: ["Excel"],
            description: "Design business slides, structure findings logically, summarize data anomalies, and present actionable metrics.",
            resources: [{ name: "Storytelling with Data blog", url: "https://www.storytellingwithdata.com/blog", type: "Tutorial" }]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Store Sales Spreadsheet Audit",
        description: "Wrangle raw transactional store records, fix formats, build pivot tables, and chart monthly categories.",
        difficulty: "Beginner",
        skills: ["Excel"],
        hours: 12,
        steps: [
          "Format raw values, delete duplicates, and resolve null entries.",
          "Implement XLOOKUP linking product prices tables.",
          "Generate pivot tables summarizing monthly category revenues.",
          "Build visual bar charts highlighting top categories."
        ]
      },
      {
        name: "SaaS KPI Power BI Dashboard",
        description: "Connect customer database records, design relational metrics, and compile interactive charts.",
        difficulty: "Intermediate",
        skills: ["SQL", "Power BI"],
        hours: 25,
        steps: [
          "Write database query joins aggregating signups and customer values.",
          "Import tables into Power BI and create relational data models.",
          "Write DAX formulas calculating metrics like ARPU and churn rates.",
          "Design interactive filter sliders showing dynamic cohort metrics."
        ]
      },
      {
        name: "Client Behavior Python Review",
        description: "Analyze website logs using Python, clean transaction datasets, and identify purchasing behavior trends.",
        difficulty: "Advanced",
        skills: ["Python", "Pandas", "Statistics"],
        hours: 35,
        steps: [
          "Load login log files and convert timestamps into datetime objects.",
          "Clean dataset anomalies and compute shopping basket associations.",
          "Run correlation checks identifying key features driving conversion success.",
          "Generate visual summaries and compile a PDF executive deck."
        ]
      }
    ]
  },

  "ui-ux": {
    title: "UI/UX Designer",
    description: "Conduct user research, design wireframes, build high-fidelity interactive prototypes, and create scalable design systems.",
    skills: ["Figma", "Adobe XD", "Wireframing", "User Research", "Information Architecture", "Prototyping", "Design Systems", "Usability Testing"],
    phases: [
      {
        name: "Phase 1: Design Thinking & Wireframing Basics",
        description: "Understand user-centric design principles, sketch app interfaces, and master basic vector layouts.",
        topics: [
          {
            id: "ui_fundamentals",
            name: "UI Design & Typography Foundations",
            hours: 25,
            skills: ["Figma"],
            description: "Learn layout grid systems, spacing rules, color theories, typography hierarchy, and visual design foundations.",
            resources: [{ name: "Refactoring UI", url: "https://www.refactoringui.com/", type: "Book" }]
          },
          {
            id: "ux_research",
            name: "User Research & Information Architecture",
            hours: 30,
            skills: ["User Research", "Information Architecture"],
            description: "Build user personas, map user flows, organize site structures, conduct card sorting, and define navigation schemas.",
            resources: [{ name: "NN/g UX Articles", url: "https://www.nngroup.com/articles/", type: "Docs" }]
          },
          {
            id: "ui_wireframes",
            name: "Low-Fidelity Wireframes in Figma",
            hours: 20,
            skills: ["Wireframing"],
            description: "Master Figma vector tools, auto layouts, reusable components, and create quick wireframe structures.",
            resources: [{ name: "Figma Learn Tutorials", url: "https://help.figma.com/hc/en-us/categories/360002051613-Learn-Figma", type: "Interactive" }]
          }
        ]
      },
      {
        name: "Phase 2: High-Fidelity Mockups & Interactive Prototypes",
        description: "Apply visual branding styles, write component guidelines, and compile click-through interactions.",
        topics: [
          {
            id: "ui_mockups",
            name: "High-Fidelity Mockups",
            hours: 35,
            skills: ["Figma", "Design Systems"],
            description: "Apply shadows, color gradients, select modern fonts, design icons, and maintain design systems.",
            resources: [{ name: "Design Systems Repo", url: "https://designsystemsrepo.com/design-systems-list/", type: "Docs" }]
          },
          {
            id: "ui_prototype",
            name: "Advanced Prototyping & Micro-interactions",
            hours: 35,
            skills: ["Prototyping"],
            description: "Learn Figma Smart Animate, interactive components, hover/click behaviors, variable bindings, and dynamic transitions.",
            resources: [{ name: "Figma Prototyping Guide", url: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma", type: "Tutorial" }]
          }
        ]
      },
      {
        name: "Phase 3: Testing, Audits & Developer Handoffs",
        description: "Test designs with real users, check accessibility compliance, and export assets for developers.",
        topics: [
          {
            id: "ux_testing",
            name: "Usability Testing & Feedback Loops",
            hours: 20,
            skills: ["Usability Testing"],
            description: "Conduct moderated tests, log behavioral events, map user difficulties, and refine design layouts.",
            resources: [{ name: "Usability.gov guides", url: "https://www.usability.gov/", type: "Docs" }]
          },
          {
            id: "ui_handoff",
            name: "Developer Handoff & Spec Sheets",
            hours: 15,
            skills: ["Figma"],
            description: "Structure workspace grids, export assets, compile components specifications, and write UX requirements.",
            resources: [{ name: "Figma Developer Handoff guide", url: "https://www.figma.com/resource-hub/developer-handoff/", type: "Tutorial" }]
          }
        ]
      }
    ],
    projects: [
      {
        name: "Recipe Mobile App Wireframes",
        description: "Create low-fidelity user flow wireframes charting search, details display, and cooking screens.",
        difficulty: "Beginner",
        skills: ["Wireframing", "User Research"],
        hours: 15,
        steps: [
          "Sketch user personas and outline basic user actions paths.",
          "Build low-fidelity mobile screen frames in Figma.",
          "Map interactive clicks linking search outputs with detail page profiles.",
          "Conduct user review tests with 3 users, modifying layout structures."
        ]
      },
      {
        name: "SaaS Dashboard High-Fidelity UI",
        description: "Design a complete responsive analytics dashboard interface using dynamic components and light/dark modes.",
        difficulty: "Intermediate",
        skills: ["Figma", "Design Systems"],
        hours: 30,
        steps: [
          "Define typography, color palettes, and container border-radius properties.",
          "Create side navigation lists, dashboard metric cards, and charts mockups.",
          "Build reusable table components utilizing Auto Layout variables.",
          "Implement theme styles and design dark-mode layout toggles."
        ]
      },
      {
        name: "Ride-Sharing Interactive Prototype",
        description: "Construct a high-fidelity mobile flow simulating booking a ride, complete with animations and overlays.",
        difficulty: "Advanced",
        skills: ["Figma", "Prototyping", "Usability Testing"],
        hours: 45,
        steps: [
          "Design maps overlays, user profiles, inputs forms, and confirmation cards.",
          "Implement Figma Smart Animate flows showing loading paths and driver selections.",
          "Create interactive components handling keyboard inputs simulation.",
          "Test prototypes with users, identifying layout bottlenecks."
        ]
      }
    ]
  }
};
