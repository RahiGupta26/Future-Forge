export const careerData = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    icon: '💻',
    tagline: 'Build the digital world, one line of code at a time',
    color: '#6C63FF',
    gradient: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    skills: [
      { name: 'JavaScript / TypeScript', level: 95, category: 'core' },
      { name: 'React / Angular / Vue', level: 90, category: 'core' },
      { name: 'Node.js / Python', level: 85, category: 'core' },
      { name: 'Data Structures & Algorithms', level: 90, category: 'fundamental' },
      { name: 'System Design', level: 80, category: 'advanced' },
      { name: 'Git & Version Control', level: 95, category: 'tools' },
      { name: 'SQL & NoSQL Databases', level: 85, category: 'core' },
      { name: 'CI/CD & DevOps Basics', level: 75, category: 'tools' },
      { name: 'Testing & Debugging', level: 85, category: 'fundamental' },
      { name: 'API Design (REST / GraphQL)', level: 88, category: 'core' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 600000, label: '₹6L' },
      { year: 'Year 2', salary: 1000000, label: '₹10L' },
      { year: 'Year 4', salary: 1800000, label: '₹18L' },
      { year: 'Year 6', salary: 2800000, label: '₹28L' },
      { year: 'Year 8', salary: 4000000, label: '₹40L' },
      { year: 'Year 10+', salary: 6000000, label: '₹60L+' }
    ],
    companies: [
      { name: 'Google', logo: '🔵', type: 'FAANG' },
      { name: 'Microsoft', logo: '🟦', type: 'FAANG' },
      { name: 'Amazon', logo: '🟠', type: 'FAANG' },
      { name: 'Flipkart', logo: '🟡', type: 'Indian Tech' },
      { name: 'Razorpay', logo: '🔷', type: 'Startup' },
      { name: 'Atlassian', logo: '🔹', type: 'Product' },
      { name: 'Adobe', logo: '🔴', type: 'Product' },
      { name: 'Stripe', logo: '🟣', type: 'Fintech' }
    ],
    dailyRoutine: [
      { time: '9:00 AM', activity: 'Stand-up meeting with team', icon: '☕', duration: '15 min' },
      { time: '9:30 AM', activity: 'Code review & PR feedback', icon: '👀', duration: '1 hr' },
      { time: '10:30 AM', activity: 'Feature development — deep coding', icon: '💻', duration: '2.5 hrs' },
      { time: '1:00 PM', activity: 'Lunch break & recharge', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Architecture discussion / Design doc', icon: '📝', duration: '1 hr' },
      { time: '3:00 PM', activity: 'Bug fixing & debugging', icon: '🐛', duration: '1.5 hrs' },
      { time: '4:30 PM', activity: 'Writing tests & documentation', icon: '✅', duration: '1 hr' },
      { time: '5:30 PM', activity: 'Learning / Side project / Open source', icon: '📚', duration: '1 hr' },
      { time: '6:30 PM', activity: 'Wrap-up & plan tomorrow', icon: '🌅', duration: '30 min' }
    ],
    projects: [
      { title: 'Personal Portfolio Website', description: 'Build a responsive portfolio showcasing your projects, skills, and blog posts.', difficulty: 'Beginner', tech: ['HTML', 'CSS', 'JavaScript', 'React'] },
      { title: 'E-Commerce Platform', description: 'Full-stack e-commerce app with cart, payments, and admin dashboard.', difficulty: 'Intermediate', tech: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
      { title: 'Real-Time Chat Application', description: 'WebSocket-based chat with rooms, typing indicators, and media sharing.', difficulty: 'Intermediate', tech: ['React', 'Socket.io', 'Node.js', 'Redis'] },
      { title: 'Task Management System', description: 'Kanban-style project management tool with drag-and-drop, teams, and analytics.', difficulty: 'Advanced', tech: ['React', 'TypeScript', 'PostgreSQL', 'Docker'] },
      { title: 'Open Source Contribution', description: 'Contribute to a popular open-source project. Fix bugs, add features, write docs.', difficulty: 'Advanced', tech: ['Git', 'Any Language', 'GitHub Actions'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Developer', description: 'Learn fundamentals, build projects, get first job. Focus on one tech stack.' },
      { year: 'Year 2-3', milestone: 'Mid-Level Developer', description: 'Lead small features, mentor juniors, learn system design. First promotion.' },
      { year: 'Year 4-5', milestone: 'Senior Developer', description: 'Own major systems, drive technical decisions, lead projects end-to-end.' },
      { year: 'Year 6-8', milestone: 'Staff / Lead Engineer', description: 'Cross-team impact, architect solutions, influence tech strategy.' },
      { year: 'Year 10+', milestone: 'Principal / CTO Track', description: 'Company-wide technical leadership, industry recognition, shape engineering culture.' }
    ],
    interviewPrep: {
      questions: [
        'Explain the difference between var, let, and const in JavaScript.',
        'What is the virtual DOM and how does React use it?',
        'Design a URL shortener like bit.ly — walk through the system design.',
        'Implement a LRU Cache with O(1) get and put operations.',
        'What are SOLID principles? Give examples in your preferred language.',
        'Explain the event loop in JavaScript. How do promises work?',
        'How would you optimize a slow database query?',
        'Describe a challenging bug you fixed. What was your approach?'
      ],
      tips: [
        'Practice DSA daily on LeetCode — aim for 300+ problems',
        'Build 3-5 solid projects that demonstrate different skills',
        'Contribute to open source for real-world coding experience',
        'Mock interviews are essential — practice with peers weekly',
        'Learn system design fundamentals even as a junior developer',
        'Write clean, readable code during interviews — communicate your thought process'
      ],
      resources: [
        { name: 'LeetCode', url: 'https://leetcode.com', type: 'Practice' },
        { name: 'NeetCode Roadmap', url: 'https://neetcode.io', type: 'Roadmap' },
        { name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'Learning' },
        { name: 'JavaScript.info', url: 'https://javascript.info', type: 'Reference' }
      ]
    },
    mentorAdvice: [
      { question: 'How do I start my career?', answer: 'Start by mastering one programming language deeply — I recommend JavaScript or Python. Build 3-5 solid projects, contribute to open source, and start applying. Your first job matters less than getting started. Learn on the job and stay curious!' },
      { question: 'What skills should I focus on?', answer: 'Focus on fundamentals first: Data Structures, Algorithms, and one full-stack technology. Then expand to System Design, Testing, and DevOps. Soft skills like communication and teamwork are equally important. Never stop learning!' },
      { question: 'How do I crack FAANG interviews?', answer: 'It typically takes 3-6 months of dedicated prep. Solve 300+ LeetCode problems (focus on patterns, not quantity). Master system design for senior roles. Do weekly mock interviews. Study behavioral questions with the STAR method. Consistency beats intensity.' },
      { question: 'What is the best tech stack to learn?', answer: 'For web development: React + Node.js + PostgreSQL is a powerful combo. But the best stack is the one you can build complete projects with. Focus on understanding concepts deeply rather than chasing every new framework.' },
      { question: 'How to handle imposter syndrome?', answer: 'Every developer feels this — even senior engineers at FAANG. Remember: you do not need to know everything. Focus on growth, not perfection. Keep a "wins journal" of things you have learned. Compare yourself to your past self, not to others.' }
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    icon: '📊',
    tagline: 'Turn raw data into powerful insights that drive decisions',
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
    skills: [
      { name: 'Python / R Programming', level: 95, category: 'core' },
      { name: 'Machine Learning', level: 90, category: 'core' },
      { name: 'Deep Learning (TensorFlow/PyTorch)', level: 80, category: 'advanced' },
      { name: 'Statistics & Probability', level: 92, category: 'fundamental' },
      { name: 'SQL & Data Wrangling', level: 88, category: 'core' },
      { name: 'Data Visualization (Matplotlib/Tableau)', level: 85, category: 'tools' },
      { name: 'NLP / Computer Vision', level: 75, category: 'advanced' },
      { name: 'Feature Engineering', level: 85, category: 'core' },
      { name: 'Big Data (Spark/Hadoop)', level: 70, category: 'tools' },
      { name: 'A/B Testing & Experimentation', level: 80, category: 'fundamental' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 700000, label: '₹7L' },
      { year: 'Year 2', salary: 1200000, label: '₹12L' },
      { year: 'Year 4', salary: 2200000, label: '₹22L' },
      { year: 'Year 6', salary: 3500000, label: '₹35L' },
      { year: 'Year 8', salary: 5000000, label: '₹50L' },
      { year: 'Year 10+', salary: 7500000, label: '₹75L+' }
    ],
    companies: [
      { name: 'Google AI', logo: '🧠', type: 'FAANG' },
      { name: 'Meta', logo: '🔵', type: 'FAANG' },
      { name: 'Netflix', logo: '🔴', type: 'FAANG' },
      { name: 'Swiggy', logo: '🟠', type: 'Indian Tech' },
      { name: 'Tiger Analytics', logo: '🐯', type: 'Analytics' },
      { name: 'Fractal', logo: '🔷', type: 'Analytics' },
      { name: 'Mu Sigma', logo: '📐', type: 'Analytics' },
      { name: 'OpenAI', logo: '🤖', type: 'AI Research' }
    ],
    dailyRoutine: [
      { time: '9:00 AM', activity: 'Check model performance metrics', icon: '📈', duration: '30 min' },
      { time: '9:30 AM', activity: 'Data exploration & cleaning', icon: '🧹', duration: '2 hrs' },
      { time: '11:30 AM', activity: 'Feature engineering & model training', icon: '⚙️', duration: '2 hrs' },
      { time: '1:30 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:30 PM', activity: 'Stakeholder meeting — present insights', icon: '📊', duration: '1 hr' },
      { time: '3:30 PM', activity: 'A/B test analysis & reporting', icon: '🔬', duration: '1.5 hrs' },
      { time: '5:00 PM', activity: 'Research papers & new techniques', icon: '📚', duration: '1 hr' },
      { time: '6:00 PM', activity: 'Documentation & code cleanup', icon: '📝', duration: '30 min' },
      { time: '6:30 PM', activity: 'Wrap-up & plan experiments', icon: '🌅', duration: '30 min' }
    ],
    projects: [
      { title: 'Exploratory Data Analysis Dashboard', description: 'Analyze and visualize a real-world dataset. Create interactive charts and derive insights.', difficulty: 'Beginner', tech: ['Python', 'Pandas', 'Matplotlib', 'Jupyter'] },
      { title: 'Movie Recommendation System', description: 'Build a collaborative filtering recommendation engine using ML algorithms.', difficulty: 'Intermediate', tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask'] },
      { title: 'Sentiment Analysis Pipeline', description: 'NLP pipeline that analyzes customer reviews and classifies sentiment in real-time.', difficulty: 'Intermediate', tech: ['Python', 'NLTK', 'TensorFlow', 'FastAPI'] },
      { title: 'Fraud Detection Model', description: 'Build a model to detect fraudulent transactions using imbalanced classification techniques.', difficulty: 'Advanced', tech: ['Python', 'XGBoost', 'SMOTE', 'MLflow'] },
      { title: 'End-to-End ML Pipeline', description: 'Production ML pipeline with data ingestion, training, deployment, and monitoring.', difficulty: 'Advanced', tech: ['Python', 'Docker', 'Airflow', 'AWS SageMaker'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Data Analyst', description: 'Master Python, SQL, and statistics. Build a strong portfolio of EDA projects.' },
      { year: 'Year 2-3', milestone: 'Data Scientist', description: 'Build ML models in production. Learn deep learning and experiment design.' },
      { year: 'Year 4-5', milestone: 'Senior Data Scientist', description: 'Lead ML projects, mentor team, influence product decisions with data.' },
      { year: 'Year 6-8', milestone: 'Lead / Principal DS', description: 'Define data strategy, build ML platforms, cross-org impact.' },
      { year: 'Year 10+', milestone: 'Head of Data Science / AI', description: 'Shape company AI vision, build and lead large data teams.' }
    ],
    interviewPrep: {
      questions: [
        'Explain the bias-variance tradeoff with an example.',
        'How do you handle missing data in a dataset?',
        'Explain the difference between L1 and L2 regularization.',
        'Design a recommendation system for an e-commerce platform.',
        'What evaluation metrics would you use for an imbalanced classification problem?',
        'Explain how gradient descent works. What are its variants?',
        'How would you design an A/B test for a new feature?',
        'What is the curse of dimensionality?'
      ],
      tips: [
        'Master statistics — it is the foundation of data science',
        'Build end-to-end projects, not just Jupyter notebooks',
        'Learn SQL deeply — most DS interviews include SQL rounds',
        'Practice explaining complex concepts simply',
        'Kaggle competitions are great for building practical skills',
        'Understand business context — data science is about solving problems'
      ],
      resources: [
        { name: 'Kaggle', url: 'https://kaggle.com', type: 'Practice' },
        { name: 'StatQuest YouTube', url: 'https://youtube.com/statquest', type: 'Learning' },
        { name: 'Fast.ai', url: 'https://fast.ai', type: 'Course' },
        { name: 'Towards Data Science', url: 'https://towardsdatascience.com', type: 'Blog' }
      ]
    },
    mentorAdvice: [
      { question: 'How do I start in data science?', answer: 'Start with Python and statistics. Take courses on Coursera or fast.ai. Build projects using real datasets from Kaggle. Focus on understanding the math behind algorithms, not just using libraries. A strong portfolio beats certifications.' },
      { question: 'Do I need a PhD?', answer: 'No! While a PhD helps for research roles, most industry data science positions value practical skills and project experience. A strong portfolio, Kaggle profile, and solid fundamentals will get you far. Focus on building things.' },
      { question: 'Python or R?', answer: 'Python is the industry standard and more versatile. Start with Python. R is great for statistical analysis and academic research, but Python ecosystem (pandas, scikit-learn, PyTorch) dominates industry. You can always learn R later.' },
      { question: 'How important is math?', answer: 'Very important for understanding, but you do not need a math degree. Focus on: Linear Algebra, Calculus (gradients), Probability & Statistics, and Optimization. Understanding the intuition behind algorithms is more important than proofs.' },
      { question: 'How to transition from another field?', answer: 'Many successful data scientists come from non-CS backgrounds. Leverage your domain expertise — a biologist who can code ML is more valuable than a generic DS in biotech. Start with online courses, build projects in your domain, and network.' }
    ]
  },
  {
    id: 'ux-designer',
    title: 'UX/UI Designer',
    icon: '🎨',
    tagline: 'Craft beautiful experiences that users love',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    skills: [
      { name: 'Figma / Sketch / Adobe XD', level: 95, category: 'core' },
      { name: 'User Research & Testing', level: 90, category: 'fundamental' },
      { name: 'Wireframing & Prototyping', level: 92, category: 'core' },
      { name: 'Visual Design & Typography', level: 88, category: 'core' },
      { name: 'Design Systems', level: 85, category: 'advanced' },
      { name: 'HTML / CSS / Basic JS', level: 75, category: 'tools' },
      { name: 'Interaction Design', level: 88, category: 'core' },
      { name: 'Accessibility (a11y)', level: 80, category: 'fundamental' },
      { name: 'Motion Design', level: 70, category: 'advanced' },
      { name: 'Information Architecture', level: 85, category: 'fundamental' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 500000, label: '₹5L' },
      { year: 'Year 2', salary: 900000, label: '₹9L' },
      { year: 'Year 4', salary: 1600000, label: '₹16L' },
      { year: 'Year 6', salary: 2500000, label: '₹25L' },
      { year: 'Year 8', salary: 3500000, label: '₹35L' },
      { year: 'Year 10+', salary: 5000000, label: '₹50L+' }
    ],
    companies: [
      { name: 'Apple', logo: '🍎', type: 'FAANG' },
      { name: 'Google', logo: '🔵', type: 'FAANG' },
      { name: 'Airbnb', logo: '🏠', type: 'Product' },
      { name: 'CRED', logo: '💳', type: 'Indian Startup' },
      { name: 'Swiggy', logo: '🟠', type: 'Indian Tech' },
      { name: 'Figma', logo: '🎨', type: 'Design Tool' },
      { name: 'Spotify', logo: '🟢', type: 'Product' },
      { name: 'Notion', logo: '📝', type: 'Product' }
    ],
    dailyRoutine: [
      { time: '9:00 AM', activity: 'Review design feedback & comments', icon: '💬', duration: '30 min' },
      { time: '9:30 AM', activity: 'User research & interviews', icon: '🎙️', duration: '1.5 hrs' },
      { time: '11:00 AM', activity: 'Wireframing & ideation', icon: '✏️', duration: '2 hrs' },
      { time: '1:00 PM', activity: 'Lunch & design inspiration', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'High-fidelity design in Figma', icon: '🎨', duration: '2.5 hrs' },
      { time: '4:30 PM', activity: 'Design review with developers', icon: '👥', duration: '1 hr' },
      { time: '5:30 PM', activity: 'Usability testing & iteration', icon: '🔄', duration: '1 hr' },
      { time: '6:30 PM', activity: 'Portfolio & learning', icon: '📚', duration: '30 min' }
    ],
    projects: [
      { title: 'Mobile App Redesign', description: 'Redesign an existing app with improved UX. Include research, wireframes, and hi-fi mockups.', difficulty: 'Beginner', tech: ['Figma', 'User Research', 'Prototyping'] },
      { title: 'Design System', description: 'Create a comprehensive design system with components, tokens, and documentation.', difficulty: 'Intermediate', tech: ['Figma', 'Storybook', 'Documentation'] },
      { title: 'E-Commerce UX Case Study', description: 'End-to-end UX case study for an e-commerce platform with user testing results.', difficulty: 'Intermediate', tech: ['Figma', 'Maze', 'User Testing'] },
      { title: 'Dashboard Design', description: 'Design a complex analytics dashboard with data visualization and responsive layouts.', difficulty: 'Advanced', tech: ['Figma', 'Data Viz', 'Responsive Design'] },
      { title: 'Accessibility Audit & Redesign', description: 'Audit an existing product for accessibility issues and redesign to meet WCAG standards.', difficulty: 'Advanced', tech: ['Figma', 'WCAG', 'Screen Readers'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior UI Designer', description: 'Master design tools, build portfolio, learn design principles. Land first design role.' },
      { year: 'Year 2-3', milestone: 'UX/UI Designer', description: 'Own end-to-end design projects, conduct user research, build design systems.' },
      { year: 'Year 4-5', milestone: 'Senior Designer', description: 'Lead design for a product area, mentor juniors, influence product strategy.' },
      { year: 'Year 6-8', milestone: 'Design Lead / Manager', description: 'Build and lead design team, define design culture, cross-functional leadership.' },
      { year: 'Year 10+', milestone: 'Head of Design / VP Design', description: 'Shape company design vision, build world-class design organization.' }
    ],
    interviewPrep: {
      questions: [
        'Walk us through your design process for a recent project.',
        'How do you handle disagreements with product managers or developers?',
        'Design a food delivery app for elderly users — talk through your approach.',
        'How do you measure the success of a design?',
        'What is your approach to accessibility in design?',
        'Describe a time you advocated for the user against business pressure.',
        'How do you prioritize design tasks with limited resources?',
        'Critique this existing app design and suggest improvements.'
      ],
      tips: [
        'Your portfolio is your resume — invest time in case studies',
        'Always explain your WHY — reasoning matters more than pixels',
        'Learn basic HTML/CSS — it earns developer trust and respect',
        'Practice whiteboard design challenges with a timer',
        'Stay updated with design trends but focus on timeless principles',
        'Network in the design community — attend meetups and conferences'
      ],
      resources: [
        { name: 'Dribbble', url: 'https://dribbble.com', type: 'Inspiration' },
        { name: 'Nielsen Norman Group', url: 'https://nngroup.com', type: 'Research' },
        { name: 'Figma Community', url: 'https://figma.com/community', type: 'Resources' },
        { name: 'Laws of UX', url: 'https://lawsofux.com', type: 'Learning' }
      ]
    },
    mentorAdvice: [
      { question: 'How do I build a portfolio?', answer: 'Quality over quantity — 3-5 strong case studies beat 20 dribbble shots. Each case study should show: problem, research, process, solution, and results. Include real projects, redesigns, or conceptual work. Show your thinking, not just final pixels.' },
      { question: 'Figma or Sketch?', answer: 'Figma, hands down. It is the industry standard, free for students, browser-based, and has the best collaboration features. Master Figma first: auto-layout, components, variants, prototyping. The tool matters less than your design thinking.' },
      { question: 'Do I need to code?', answer: 'You do not need to be a developer, but knowing HTML/CSS basics is a superpower. It helps you design feasible interfaces, communicate with developers, and understand constraints. Learning basic React is a bonus that sets you apart.' },
      { question: 'How important is user research?', answer: 'It is everything. Beautiful designs that do not solve user problems are art, not design. Learn to conduct user interviews, usability tests, and surveys. Data-informed design decisions are what separate good designers from great ones.' },
      { question: 'How to handle creative block?', answer: 'Step away from the screen. Browse Dribbble, Behance, or real-world design for inspiration. Talk to users — their pain points spark ideas. Try crazy 8s sketching. Remember: your first design is never your best. Iteration is the process.' }
    ]
  },
  {
    id: 'cloud-architect',
    title: 'Cloud Architect',
    icon: '☁️',
    tagline: 'Design and build the infrastructure that powers the internet',
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
    skills: [
      { name: 'AWS / Azure / GCP', level: 95, category: 'core' },
      { name: 'Docker & Kubernetes', level: 90, category: 'core' },
      { name: 'Infrastructure as Code (Terraform)', level: 88, category: 'core' },
      { name: 'Networking & Security', level: 85, category: 'fundamental' },
      { name: 'CI/CD Pipelines', level: 90, category: 'core' },
      { name: 'Microservices Architecture', level: 85, category: 'advanced' },
      { name: 'Linux Administration', level: 88, category: 'fundamental' },
      { name: 'Monitoring & Observability', level: 82, category: 'tools' },
      { name: 'Cost Optimization', level: 78, category: 'advanced' },
      { name: 'Serverless Computing', level: 80, category: 'core' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 600000, label: '₹6L' },
      { year: 'Year 2', salary: 1200000, label: '₹12L' },
      { year: 'Year 4', salary: 2200000, label: '₹22L' },
      { year: 'Year 6', salary: 3500000, label: '₹35L' },
      { year: 'Year 8', salary: 5000000, label: '₹50L' },
      { year: 'Year 10+', salary: 7000000, label: '₹70L+' }
    ],
    companies: [
      { name: 'AWS', logo: '☁️', type: 'Cloud Provider' },
      { name: 'Microsoft Azure', logo: '🟦', type: 'Cloud Provider' },
      { name: 'Google Cloud', logo: '🔵', type: 'Cloud Provider' },
      { name: 'Infosys', logo: '🔷', type: 'Consulting' },
      { name: 'HashiCorp', logo: '⬛', type: 'DevOps' },
      { name: 'Red Hat', logo: '🔴', type: 'Enterprise' },
      { name: 'Datadog', logo: '🐕', type: 'Monitoring' },
      { name: 'Snowflake', logo: '❄️', type: 'Data Cloud' }
    ],
    dailyRoutine: [
      { time: '9:00 AM', activity: 'Check infrastructure alerts & dashboards', icon: '🔔', duration: '30 min' },
      { time: '9:30 AM', activity: 'Architecture review meeting', icon: '📐', duration: '1 hr' },
      { time: '10:30 AM', activity: 'Write Infrastructure as Code (Terraform)', icon: '📝', duration: '2 hrs' },
      { time: '12:30 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '1:30 PM', activity: 'Security audit & compliance check', icon: '🔒', duration: '1.5 hrs' },
      { time: '3:00 PM', activity: 'CI/CD pipeline optimization', icon: '🔄', duration: '1.5 hrs' },
      { time: '4:30 PM', activity: 'Cost analysis & optimization', icon: '💰', duration: '1 hr' },
      { time: '5:30 PM', activity: 'Team mentoring & knowledge sharing', icon: '📚', duration: '1 hr' },
      { time: '6:30 PM', activity: 'Cloud certification study', icon: '📚', duration: '30 min' }
    ],
    projects: [
      { title: 'Deploy a Static Website on AWS S3', description: 'Host a static website using S3, CloudFront, and Route 53 with CI/CD.', difficulty: 'Beginner', tech: ['AWS S3', 'CloudFront', 'GitHub Actions'] },
      { title: 'Containerized Microservices', description: 'Deploy a multi-service application on Kubernetes with auto-scaling and monitoring.', difficulty: 'Intermediate', tech: ['Docker', 'Kubernetes', 'Helm', 'Prometheus'] },
      { title: 'Serverless API Backend', description: 'Build a fully serverless REST API using Lambda, API Gateway, and DynamoDB.', difficulty: 'Intermediate', tech: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'SAM'] },
      { title: 'Multi-Cloud Infrastructure', description: 'Design and deploy infrastructure across multiple cloud providers using Terraform.', difficulty: 'Advanced', tech: ['Terraform', 'AWS', 'GCP', 'Ansible'] },
      { title: 'Disaster Recovery Architecture', description: 'Design and implement a multi-region disaster recovery solution with automated failover.', difficulty: 'Advanced', tech: ['AWS', 'Route53', 'RDS', 'CloudFormation'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Cloud Engineer / DevOps', description: 'Learn Linux, networking, one cloud platform. Get AWS/Azure certified.' },
      { year: 'Year 2-3', milestone: 'Senior Cloud Engineer', description: 'Master IaC, Kubernetes, CI/CD. Design scalable architectures.' },
      { year: 'Year 4-5', milestone: 'Cloud Architect', description: 'Lead cloud migration projects, define architecture standards, multi-cloud expertise.' },
      { year: 'Year 6-8', milestone: 'Principal Architect', description: 'Enterprise-wide cloud strategy, build cloud centers of excellence.' },
      { year: 'Year 10+', milestone: 'VP Infrastructure / CTO', description: 'Define technology vision, lead massive-scale infrastructure organizations.' }
    ],
    interviewPrep: {
      questions: [
        'Design a highly available web application architecture on AWS.',
        'How do you handle secrets management in cloud environments?',
        'Explain the difference between vertical and horizontal scaling.',
        'How would you migrate a monolithic application to microservices?',
        'Design a CI/CD pipeline for a large development team.',
        'How do you optimize cloud costs without sacrificing performance?',
        'Explain the CAP theorem and its implications for distributed systems.',
        'How do you ensure security in a multi-tenant cloud environment?'
      ],
      tips: [
        'Get certified — AWS Solutions Architect is the gold standard',
        'Build real projects on cloud platforms using free tier',
        'Learn Terraform deeply — it is used everywhere',
        'Understand networking fundamentals — VPC, subnets, DNS',
        'Practice drawing architecture diagrams for every system you use',
        'Cost optimization skills are highly valued and often tested'
      ],
      resources: [
        { name: 'AWS Free Tier', url: 'https://aws.amazon.com/free', type: 'Practice' },
        { name: 'Cloud Resume Challenge', url: 'https://cloudresumechallenge.dev', type: 'Project' },
        { name: 'Terraform Docs', url: 'https://terraform.io', type: 'Reference' },
        { name: 'A Cloud Guru', url: 'https://acloudguru.com', type: 'Learning' }
      ]
    },
    mentorAdvice: [
      { question: 'AWS, Azure, or GCP?', answer: 'Start with AWS — it has the largest market share and most job openings. Once you master one platform, concepts transfer easily. AWS Solutions Architect certification is the most recognized. But do not ignore multi-cloud skills long-term.' },
      { question: 'How important are certifications?', answer: 'Very important for cloud roles, especially early career. They validate your knowledge and open doors. Start with AWS Cloud Practitioner, then Solutions Architect Associate. Each certification typically leads to a 10-20% salary bump.' },
      { question: 'DevOps or Cloud Architecture?', answer: 'They overlap heavily. Start with DevOps (CI/CD, containers, automation) and naturally grow into architecture. DevOps gives you hands-on skills, while architecture adds the strategic thinking. Both paths lead to high-paying senior roles.' },
      { question: 'How do I practice without spending money?', answer: 'Use AWS Free Tier, GCP always-free products, and Azure free account. LocalStack simulates AWS locally. Minikube runs Kubernetes on your laptop. The Cloud Resume Challenge is a free, structured project. Many labs on A Cloud Guru are included.' },
      { question: 'Is cloud just a trend?', answer: 'Absolutely not. Cloud is the foundation of modern tech. Every company is either on the cloud or migrating. Gartner predicts cloud spending will exceed $1 trillion by 2027. Cloud architects are among the highest-paid tech roles globally.' }
    ]
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    icon: '🔒',
    tagline: 'Protect the digital world from threats and vulnerabilities',
    color: '#EF4444',
    gradient: 'linear-gradient(135deg, #EF4444, #DC2626)',
    skills: [
      { name: 'Network Security', level: 92, category: 'core' },
      { name: 'Penetration Testing', level: 88, category: 'core' },
      { name: 'SIEM & Threat Detection', level: 85, category: 'core' },
      { name: 'Cryptography', level: 80, category: 'fundamental' },
      { name: 'Python / Bash Scripting', level: 82, category: 'tools' },
      { name: 'Incident Response', level: 88, category: 'core' },
      { name: 'Vulnerability Assessment', level: 90, category: 'core' },
      { name: 'Cloud Security', level: 78, category: 'advanced' },
      { name: 'Forensics & Malware Analysis', level: 75, category: 'advanced' },
      { name: 'Compliance (ISO 27001/GDPR)', level: 80, category: 'fundamental' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 500000, label: '₹5L' },
      { year: 'Year 2', salary: 900000, label: '₹9L' },
      { year: 'Year 4', salary: 1800000, label: '₹18L' },
      { year: 'Year 6', salary: 3000000, label: '₹30L' },
      { year: 'Year 8', salary: 4500000, label: '₹45L' },
      { year: 'Year 10+', salary: 7000000, label: '₹70L+' }
    ],
    companies: [
      { name: 'CrowdStrike', logo: '🦅', type: 'Security' },
      { name: 'Palo Alto Networks', logo: '🛡️', type: 'Security' },
      { name: 'Google Security', logo: '🔵', type: 'FAANG' },
      { name: 'Deloitte Cyber', logo: '🔷', type: 'Consulting' },
      { name: 'FireEye', logo: '🔥', type: 'Security' },
      { name: 'Cisco', logo: '🌐', type: 'Networking' },
      { name: 'IBM Security', logo: '🔹', type: 'Enterprise' },
      { name: 'Quick Heal', logo: '🏥', type: 'Indian Security' }
    ],
    dailyRoutine: [
      { time: '9:00 AM', activity: 'Review overnight security alerts', icon: '🚨', duration: '1 hr' },
      { time: '10:00 AM', activity: 'Vulnerability scanning & assessment', icon: '🔍', duration: '2 hrs' },
      { time: '12:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '1:00 PM', activity: 'Penetration testing', icon: '🎯', duration: '2 hrs' },
      { time: '3:00 PM', activity: 'Incident response & investigation', icon: '🕵️', duration: '1.5 hrs' },
      { time: '4:30 PM', activity: 'Security awareness training', icon: '📢', duration: '1 hr' },
      { time: '5:30 PM', activity: 'Report writing & documentation', icon: '📝', duration: '1 hr' },
      { time: '6:30 PM', activity: 'CTF practice & learning', icon: '🏴', duration: '30 min' }
    ],
    projects: [
      { title: 'Home Lab Security Setup', description: 'Build a home lab with virtual machines, firewalls, and intrusion detection systems.', difficulty: 'Beginner', tech: ['VirtualBox', 'pfSense', 'Snort', 'Kali Linux'] },
      { title: 'Web Application Pentesting', description: 'Find and exploit vulnerabilities in intentionally vulnerable web apps.', difficulty: 'Intermediate', tech: ['Burp Suite', 'OWASP ZAP', 'SQLMap', 'Kali'] },
      { title: 'SIEM Implementation', description: 'Set up a SIEM solution to collect, analyze, and alert on security events.', difficulty: 'Intermediate', tech: ['Splunk', 'ELK Stack', 'Suricata', 'Sigma'] },
      { title: 'Malware Analysis Lab', description: 'Analyze malware samples in a sandbox environment and write detailed reports.', difficulty: 'Advanced', tech: ['REMnux', 'IDA Pro', 'Ghidra', 'Wireshark'] },
      { title: 'Bug Bounty Program', description: 'Participate in bug bounty programs and find real vulnerabilities in production systems.', difficulty: 'Advanced', tech: ['Burp Suite', 'Recon Tools', 'Custom Scripts'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'SOC Analyst / Jr. Security', description: 'Learn networking, get CompTIA Security+, monitor security alerts.' },
      { year: 'Year 2-3', milestone: 'Security Analyst', description: 'Conduct vulnerability assessments, learn pentesting, get CEH/OSCP.' },
      { year: 'Year 4-5', milestone: 'Senior Security Engineer', description: 'Lead security projects, incident response, architecture reviews.' },
      { year: 'Year 6-8', milestone: 'Security Architect / Manager', description: 'Define security strategy, build security team, compliance leadership.' },
      { year: 'Year 10+', milestone: 'CISO', description: 'Chief Information Security Officer — enterprise-wide security leadership.' }
    ],
    interviewPrep: {
      questions: [
        'Explain the CIA triad with real-world examples.',
        'How would you respond to a ransomware attack?',
        'What is the difference between symmetric and asymmetric encryption?',
        'Explain SQL injection and how to prevent it.',
        'How do you perform a vulnerability assessment?',
        'What is the OWASP Top 10? Explain any three.',
        'Describe the incident response lifecycle.',
        'How do you secure a cloud environment?'
      ],
      tips: [
        'Get CompTIA Security+ as your first certification',
        'Practice on TryHackMe and HackTheBox regularly',
        'Learn networking deeply — it is the foundation of security',
        'Build a home lab for hands-on practice',
        'Follow security researchers on Twitter for latest threats',
        'Participate in CTF competitions to sharpen skills'
      ],
      resources: [
        { name: 'TryHackMe', url: 'https://tryhackme.com', type: 'Practice' },
        { name: 'HackTheBox', url: 'https://hackthebox.com', type: 'Practice' },
        { name: 'OWASP', url: 'https://owasp.org', type: 'Reference' },
        { name: 'PortSwigger Academy', url: 'https://portswigger.net/web-security', type: 'Learning' }
      ]
    },
    mentorAdvice: [
      { question: 'Is cybersecurity hard to get into?', answer: 'It requires dedication but is very accessible. Start with networking basics (CompTIA Network+), then security fundamentals (Security+). Practice on TryHackMe and build a home lab. The field has a massive talent shortage — demand far exceeds supply.' },
      { question: 'Do I need a CS degree?', answer: 'No! Many successful security professionals are self-taught or come from IT backgrounds. Certifications (Security+, CEH, OSCP) often matter more than degrees. Hands-on skills and a portfolio of CTF achievements speak louder than diplomas.' },
      { question: 'Red team or blue team?', answer: 'Start with blue team (defense) — it builds your foundation in monitoring, detection, and incident response. Then explore red team (offense) for pentesting and exploitation. Purple team (both) is the most valuable combination. Try both and see what excites you.' },
      { question: 'Best certifications to get?', answer: 'Progression path: CompTIA Security+ → CEH → OSCP (gold standard for pentest) → CISSP (for leadership). Each opens different doors. Security+ for entry, OSCP for technical roles, CISSP for management. Get them in order.' },
      { question: 'How is the job market?', answer: 'Exceptional. There is a global shortage of 3.5 million cybersecurity professionals. Every company needs security. Salaries are above average and growing. Remote work is common. It is one of the most future-proof career paths in tech.' }
    ]
  },
  {
    id: 'mobile-developer',
    title: 'Mobile App Developer',
    icon: '📱',
    tagline: 'Build apps that live in millions of pockets worldwide',
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
    skills: [
      { name: 'React Native / Flutter', level: 90, category: 'core' },
      { name: 'iOS (Swift/SwiftUI)', level: 85, category: 'core' },
      { name: 'Android (Kotlin/Jetpack)', level: 85, category: 'core' },
      { name: 'Mobile UI/UX Design', level: 88, category: 'core' },
      { name: 'REST APIs & GraphQL', level: 85, category: 'core' },
      { name: 'State Management', level: 82, category: 'fundamental' },
      { name: 'Firebase / Backend Services', level: 80, category: 'tools' },
      { name: 'App Store Optimization', level: 72, category: 'advanced' },
      { name: 'Testing (Unit/UI/Integration)', level: 78, category: 'fundamental' },
      { name: 'Push Notifications & Analytics', level: 75, category: 'tools' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 550000, label: '₹5.5L' },
      { year: 'Year 2', salary: 1000000, label: '₹10L' },
      { year: 'Year 4', salary: 1800000, label: '₹18L' },
      { year: 'Year 6', salary: 2800000, label: '₹28L' },
      { year: 'Year 8', salary: 4000000, label: '₹40L' },
      { year: 'Year 10+', salary: 5500000, label: '₹55L+' }
    ],
    companies: [
      { name: 'Apple', logo: '🍎', type: 'FAANG' },
      { name: 'Google', logo: '🔵', type: 'FAANG' },
      { name: 'PhonePe', logo: '🟣', type: 'Indian Fintech' },
      { name: 'Zomato', logo: '🔴', type: 'Indian Tech' },
      { name: 'Dream11', logo: '🏏', type: 'Indian Startup' },
      { name: 'Uber', logo: '⬛', type: 'Mobility' },
      { name: 'Instagram', logo: '📸', type: 'Social' },
      { name: 'Paytm', logo: '🔵', type: 'Indian Fintech' }
    ],
    dailyRoutine: [
      { time: '9:00 AM', activity: 'Check crash reports & analytics', icon: '📊', duration: '30 min' },
      { time: '9:30 AM', activity: 'Sprint standup meeting', icon: '☕', duration: '15 min' },
      { time: '10:00 AM', activity: 'Feature development & coding', icon: '📱', duration: '2.5 hrs' },
      { time: '12:30 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '1:30 PM', activity: 'UI implementation & animations', icon: '🎨', duration: '2 hrs' },
      { time: '3:30 PM', activity: 'Code review & testing', icon: '🔍', duration: '1.5 hrs' },
      { time: '5:00 PM', activity: 'Bug fixing & optimization', icon: '🐛', duration: '1 hr' },
      { time: '6:00 PM', activity: 'App Store / Play Store updates', icon: '🚀', duration: '30 min' },
      { time: '6:30 PM', activity: 'Learning new frameworks & tools', icon: '📚', duration: '30 min' }
    ],
    projects: [
      { title: 'Todo App with Local Storage', description: 'Build a beautiful todo app with categories, reminders, and local persistence.', difficulty: 'Beginner', tech: ['React Native', 'AsyncStorage', 'Expo'] },
      { title: 'Weather App', description: 'Real-time weather app with location detection, forecasts, and beautiful animations.', difficulty: 'Beginner', tech: ['Flutter', 'Weather API', 'Geolocation'] },
      { title: 'Social Media App', description: 'Instagram-like app with feed, stories, chat, and real-time notifications.', difficulty: 'Intermediate', tech: ['React Native', 'Firebase', 'Cloud Messaging'] },
      { title: 'Fitness Tracking App', description: 'Track workouts, calories, and progress with charts and health integrations.', difficulty: 'Advanced', tech: ['Flutter', 'HealthKit', 'SQLite', 'Charts'] },
      { title: 'Cross-Platform E-Commerce', description: 'Full-featured e-commerce app with payments, cart, and admin panel for iOS and Android.', difficulty: 'Advanced', tech: ['React Native', 'Stripe', 'Node.js', 'MongoDB'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Mobile Developer', description: 'Learn one framework (React Native or Flutter), build and publish first app.' },
      { year: 'Year 2-3', milestone: 'Mobile Developer', description: 'Build complex apps, learn native development, optimize performance.' },
      { year: 'Year 4-5', milestone: 'Senior Mobile Developer', description: 'Lead mobile team, architect app structure, mentor developers.' },
      { year: 'Year 6-8', milestone: 'Mobile Lead / Architect', description: 'Define mobile strategy, build frameworks, cross-platform decisions.' },
      { year: 'Year 10+', milestone: 'Director of Mobile / CTO', description: 'Lead engineering organization, product strategy, tech vision.' }
    ],
    interviewPrep: {
      questions: [
        'Explain the React Native bridge. How does it communicate with native code?',
        'What is the difference between StatefulWidget and StatelessWidget in Flutter?',
        'How do you handle state management in a large mobile app?',
        'Describe the mobile app lifecycle (iOS and Android).',
        'How do you optimize app performance and reduce battery usage?',
        'Explain push notification architecture.',
        'How do you handle offline-first app functionality?',
        'Design a ride-sharing app like Uber — explain the mobile architecture.'
      ],
      tips: [
        'Publish at least 2 apps on the App Store / Play Store',
        'Learn both React Native AND one native platform (Swift or Kotlin)',
        'Focus on smooth animations and 60fps — users notice janky apps',
        'Understand mobile-specific challenges: battery, network, storage',
        'Study Material Design and Human Interface Guidelines',
        'Build a GitHub portfolio with well-documented mobile projects'
      ],
      resources: [
        { name: 'React Native Docs', url: 'https://reactnative.dev', type: 'Reference' },
        { name: 'Flutter Docs', url: 'https://flutter.dev', type: 'Reference' },
        { name: 'Ray Wenderlich', url: 'https://kodeco.com', type: 'Tutorials' },
        { name: 'Mobile Dev Weekly', url: 'https://mobiledevweekly.com', type: 'Newsletter' }
      ]
    },
    mentorAdvice: [
      { question: 'React Native or Flutter?', answer: 'Both are excellent. React Native is great if you know JavaScript/React already — huge ecosystem and job market. Flutter offers better performance and beautiful UI out of the box with Dart. For jobs in India, React Native has more openings. Pick one and master it.' },
      { question: 'Should I learn native development?', answer: 'Eventually, yes. Understanding native platforms (Swift for iOS, Kotlin for Android) makes you a much stronger cross-platform developer. You will debug issues faster and unlock platform-specific features. Start cross-platform, then learn one native platform.' },
      { question: 'How to get my app noticed?', answer: 'App Store Optimization (ASO) is key: great screenshots, keywords, and descriptions. Get early reviews from friends and communities. Share on Product Hunt, Reddit, and Twitter. Build something that solves a real problem — word of mouth is the best marketing.' },
      { question: 'Freelance or full-time?', answer: 'Start full-time to build skills and learn from experienced teams. After 2-3 years, freelancing becomes very lucrative for mobile developers. Mobile apps are in high demand. You can also build your own apps and generate passive income through the app stores.' },
      { question: 'How competitive is the job market?', answer: 'Very favorable for mobile developers. Every company needs a mobile app. React Native and Flutter developers are especially in demand because companies want cross-platform solutions. Senior mobile developers are among the highest-paid in the industry.' }
    ]
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    icon: '🧠',
    tagline: 'Architect LLM applications, RAG systems, and intelligent agents',
    color: '#D04060',
    gradient: 'linear-gradient(135deg, #D04060, #EBB956)',
    skills: [
      { name: 'Python & FastAPI', level: 94, category: 'core' },
      { name: 'LLM APIs & Prompt Engineering', level: 95, category: 'core' },
      { name: 'RAG & Vector Databases', level: 90, category: 'core' },
      { name: 'LangChain / LlamaIndex / Agents', level: 88, category: 'tools' },
      { name: 'Transformers & Embeddings', level: 84, category: 'fundamental' },
      { name: 'Eval Frameworks & Guardrails', level: 82, category: 'advanced' },
      { name: 'Fine-Tuning (LoRA / QLoRA)', level: 78, category: 'advanced' },
      { name: 'Docker & Cloud Inference', level: 80, category: 'tools' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 800000, label: '₹8L' },
      { year: 'Year 2', salary: 1500000, label: '₹15L' },
      { year: 'Year 4', salary: 2600000, label: '₹26L' },
      { year: 'Year 6', salary: 4200000, label: '₹42L' },
      { year: 'Year 8', salary: 6000000, label: '₹60L' },
      { year: 'Year 10+', salary: 8500000, label: '₹85L+' }
    ],
    companies: [
      { name: 'OpenAI', logo: '🤖', type: 'AI Lab' },
      { name: 'Google DeepMind', logo: '🔵', type: 'FAANG' },
      { name: 'Anthropic', logo: '✴️', type: 'AI Lab' },
      { name: 'Sarvam AI', logo: '🟠', type: 'Indian AI' },
      { name: 'Krutrim', logo: '⚡', type: 'Indian AI' },
      { name: 'Perplexity', logo: '🧭', type: 'AI Search' },
      { name: 'Microsoft AI', logo: '🟦', type: 'FAANG' },
      { name: 'Hugging Face', logo: '🤗', type: 'Open Source' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Review LLM latency & eval metrics', icon: '📈', duration: '30 min' },
      { time: '10:00 AM', activity: 'Build RAG pipelines & tool calling', icon: '⚙️', duration: '2.5 hrs' },
      { time: '1:00 PM', activity: 'Lunch & AI research digest', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Prompt optimization & guardrail tuning', icon: '🎯', duration: '2 hrs' },
      { time: '4:00 PM', activity: 'Offline evaluation dataset runs', icon: '🧪', duration: '1.5 hrs' },
      { time: '5:30 PM', activity: 'Ship inference updates & docs', icon: '🚀', duration: '1 hr' }
    ],
    projects: [
      { title: 'Document Q&A RAG Assistant', description: 'Semantic search and citation-backed Q&A over PDFs using vector embeddings.', difficulty: 'Beginner', tech: ['Python', 'Qdrant', 'OpenAI API', 'FastAPI'] },
      { title: 'Autonomous Support Agent', description: 'Multi-step agent with structured tool use, memory, and human handoff.', difficulty: 'Intermediate', tech: ['Python', 'LangGraph', 'PostgreSQL', 'Redis'] },
      { title: 'LLM Evaluation Harness', description: 'Automated benchmarking suite measuring hallucination rate, latency, and cost.', difficulty: 'Advanced', tech: ['Python', 'Pytest', 'DeepEval', 'Docker'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior AI Engineer', description: 'Build RAG apps, structured outputs, and reliable API integrations.' },
      { year: 'Year 2-3', milestone: 'AI Systems Engineer', description: 'Own agent orchestration, eval pipelines, and latency/cost optimization.' },
      { year: 'Year 4-5', milestone: 'Senior AI Engineer', description: 'Lead multi-agent architectures, fine-tuning, and production safety.' },
      { year: 'Year 6-8', milestone: 'Staff AI Architect', description: 'Define enterprise AI platform standards and model routing infrastructure.' },
      { year: 'Year 10+', milestone: 'VP of AI / Chief AI Officer', description: 'Drive company-wide AI strategy and product innovation.' }
    ],
    interviewPrep: {
      questions: [
        'How does Retrieval-Augmented Generation (RAG) reduce hallucinations?',
        'How do you evaluate an LLM application without ground-truth labels?',
        'Compare chunking strategies and hybrid search (BM25 + dense vectors).',
        'How do you reduce p95 latency and token cost in production agents?'
      ],
      tips: [
        'Build measurable eval sets before tweaking prompts',
        'Understand embeddings, cosine similarity, and reranking deeply',
        'Ship real end-to-end AI apps with streaming and error fallbacks'
      ],
      resources: [
        { name: 'DeepLearning.AI', url: 'https://deeplearning.ai', type: 'Course' },
        { name: 'Hugging Face Docs', url: 'https://huggingface.co/docs', type: 'Reference' },
        { name: 'Anthropic Prompt Guide', url: 'https://docs.anthropic.com', type: 'Guide' },
        { name: 'Simon Willison Blog', url: 'https://simonwillison.net', type: 'Blog' }
      ]
    },
    mentorAdvice: [
      { question: 'How is AI Engineering different from ML Engineering?', answer: 'AI Engineers focus on building reliable applications on top of foundation models (RAG, agents, evals, APIs), while ML Engineers focus more on training, feature pipelines, and custom model weights.' },
      { question: 'What should I build first?', answer: 'Start with a clean RAG app that cites exact page numbers, plus an automated eval script testing 30 tricky edge-case questions.' }
    ]
  },
  {
    id: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    icon: '⚙️',
    tagline: 'Train, optimize, and deploy predictive models at scale',
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #10B981, #047857)',
    skills: [
      { name: 'PyTorch / TensorFlow', level: 94, category: 'core' },
      { name: 'Scikit-learn & XGBoost', level: 92, category: 'core' },
      { name: 'Linear Algebra & Optimization', level: 88, category: 'fundamental' },
      { name: 'MLOps (MLflow / Kubeflow)', level: 86, category: 'tools' },
      { name: 'Feature Stores & Spark', level: 82, category: 'tools' },
      { name: 'Model Serving (Triton / vLLM)', level: 84, category: 'advanced' },
      { name: 'Distributed GPU Training', level: 78, category: 'advanced' },
      { name: 'Data Drift & Monitoring', level: 85, category: 'fundamental' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 750000, label: '₹7.5L' },
      { year: 'Year 2', salary: 1400000, label: '₹14L' },
      { year: 'Year 4', salary: 2500000, label: '₹25L' },
      { year: 'Year 6', salary: 4000000, label: '₹40L' },
      { year: 'Year 8', salary: 5800000, label: '₹58L' },
      { year: 'Year 10+', salary: 8000000, label: '₹80L+' }
    ],
    companies: [
      { name: 'NVIDIA', logo: '🟢', type: 'Hardware & AI' },
      { name: 'Google', logo: '🔵', type: 'FAANG' },
      { name: 'Uber', logo: '⬛', type: 'Mobility' },
      { name: 'Flipkart', logo: '🟡', type: 'Indian Tech' },
      { name: 'Meesho', logo: '🟣', type: 'Indian Tech' },
      { name: 'Databricks', logo: '🧱', type: 'Data & AI' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Check training jobs & GPU utilization', icon: '🖥️', duration: '30 min' },
      { time: '10:00 AM', activity: 'Feature engineering & PyTorch experiments', icon: '⚗️', duration: '2.5 hrs' },
      { time: '1:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Optimize model quantization & serving', icon: '⚡', duration: '2 hrs' },
      { time: '4:00 PM', activity: 'Cross-functional sync with data & backend', icon: '📊', duration: '1 hr' },
      { time: '5:00 PM', activity: 'Automate CI/CD retraining pipelines', icon: '🔄', duration: '1.5 hrs' }
    ],
    projects: [
      { title: 'Real-Time Fraud Classifier', description: 'Low-latency gradient boosted model served behind FastAPI with drift alerts.', difficulty: 'Intermediate', tech: ['Python', 'LightGBM', 'FastAPI', 'MLflow'] },
      { title: 'Image Defect Detector', description: 'Fine-tuned vision transformer quantized with ONNX for edge inference.', difficulty: 'Advanced', tech: ['PyTorch', 'ONNX', 'Docker', 'CUDA'] },
      { title: 'Automated MLOps Pipeline', description: 'Reproducible training, registry promotion, and canary shadow deployment.', difficulty: 'Advanced', tech: ['Kubeflow', 'DVC', 'AWS SageMaker'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior ML Engineer', description: 'Build clean training pipelines and deploy REST inference services.' },
      { year: 'Year 2-3', milestone: 'ML Engineer', description: 'Own ranking, pricing, or vision models in production.' },
      { year: 'Year 4-5', milestone: 'Senior ML Engineer', description: 'Scale distributed training and real-time feature stores.' },
      { year: 'Year 6-8', milestone: 'Staff ML Architect', description: 'Architect multi-model ML platforms serving millions of QPS.' },
      { year: 'Year 10+', milestone: 'VP of Machine Learning', description: 'Lead applied research and platform engineering groups.' }
    ],
    interviewPrep: {
      questions: [
        'Walk through gradient boosting vs random forests and hyperparameter tuning.',
        'How do you detect and mitigate training-serving skew?',
        'Design a real-time personalized feed ranking architecture.',
        'Explain batch normalization vs layer normalization in deep networks.'
      ],
      tips: [
        'Write neural net components from scratch in PyTorch without copy-pasting',
        'Focus on software engineering rigor: tests, Docker, profiling',
        'Know precision/recall/PR-AUC tradeoffs for imbalanced datasets'
      ],
      resources: [
        { name: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials', type: 'Reference' },
        { name: 'Made With ML', url: 'https://madewithml.com', type: 'MLOps' },
        { name: 'Kaggle', url: 'https://kaggle.com', type: 'Practice' },
        { name: 'Chip Huyen Blog', url: 'https://huyenchip.com', type: 'Systems' }
      ]
    },
    mentorAdvice: [
      { question: 'What separates an MLE from a Data Scientist?', answer: 'MLEs specialize in software engineering, latency optimization, reproducible pipelines, and keeping models healthy at production scale.' }
    ]
  },
  {
    id: 'web-developer',
    title: 'Web Developer',
    icon: '🌐',
    tagline: 'Ship complete modern websites and full-stack web apps end-to-end',
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #0EA5E9)',
    skills: [
      { name: 'HTML5, CSS3 & Responsive Design', level: 95, category: 'core' },
      { name: 'JavaScript (ES6+) / TypeScript', level: 92, category: 'core' },
      { name: 'React / Next.js', level: 90, category: 'core' },
      { name: 'Node.js & Express', level: 85, category: 'core' },
      { name: 'PostgreSQL / MongoDB', level: 84, category: 'tools' },
      { name: 'Git, SEO & Web Performance', level: 86, category: 'fundamental' },
      { name: 'Authentication & Web Security', level: 80, category: 'fundamental' },
      { name: 'Vercel / Netlify / Cloud Hosting', level: 85, category: 'tools' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 500000, label: '₹5L' },
      { year: 'Year 2', salary: 900000, label: '₹9L' },
      { year: 'Year 4', salary: 1600000, label: '₹16L' },
      { year: 'Year 6', salary: 2600000, label: '₹26L' },
      { year: 'Year 8', salary: 3800000, label: '₹38L' },
      { year: 'Year 10+', salary: 5500000, label: '₹55L+' }
    ],
    companies: [
      { name: 'Vercel', logo: '▲', type: 'Web Platform' },
      { name: 'Shopify', logo: '🟢', type: 'E-Commerce' },
      { name: 'Zoho', logo: '🔴', type: 'Indian SaaS' },
      { name: 'Freshworks', logo: '🟩', type: 'Indian SaaS' },
      { name: 'Razorpay', logo: '🔷', type: 'Fintech' },
      { name: 'Webflow', logo: '🌐', type: 'Web Tool' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Sprint standup & PR reviews', icon: '☕', duration: '30 min' },
      { time: '10:00 AM', activity: 'Build pages, API routes, & database models', icon: '🌐', duration: '3 hrs' },
      { time: '1:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Cross-browser QA & Lighthouse tuning', icon: '⚡', duration: '2 hrs' },
      { time: '4:00 PM', activity: 'Deploy preview & collaborate with design', icon: '🚀', duration: '1.5 hrs' }
    ],
    projects: [
      { title: 'Interactive Agency Landing Page', description: 'Accessible, responsive multi-section marketing site scoring 100 on Lighthouse.', difficulty: 'Beginner', tech: ['HTML', 'CSS', 'JavaScript'] },
      { title: 'SaaS Booking & Billing App', description: 'Full-stack web application with auth, dashboard, and email reminders.', difficulty: 'Intermediate', tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Tailwind'] },
      { title: 'Headless E-Commerce Storefront', description: 'Fast SSR storefront with search, cart state, and order webhooks.', difficulty: 'Advanced', tech: ['React', 'Node.js', 'Stripe', 'Redis'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Web Developer', description: 'Master semantic HTML, CSS layouts, JavaScript, and ship live sites.' },
      { year: 'Year 2-3', milestone: 'Full-Stack Web Developer', description: 'Own SSR frameworks, APIs, databases, and deployment workflows.' },
      { year: 'Year 4-5', milestone: 'Senior Web Engineer', description: 'Lead web architecture, Core Web Vitals, and team engineering quality.' },
      { year: 'Year 6-8', milestone: 'Lead Web Architect', description: 'Design multi-product web platforms and shared component libraries.' },
      { year: 'Year 10+', milestone: 'Engineering Director / Founder', description: 'Lead web engineering orgs or launch independent SaaS products.' }
    ],
    interviewPrep: {
      questions: [
        'Explain the difference between SSR, SSG, and CSR.',
        'How does CORS work and how do you configure it securely?',
        'What causes layout shifts (CLS) and how do you eliminate them?',
        'Compare cookies, localStorage, and sessionStorage for auth tokens.'
      ],
      tips: [
        'Deploy every project live with a real custom or preview URL',
        'Master browser DevTools Network, Performance, and Elements panels',
        'Know semantic HTML and keyboard accessibility cold'
      ],
      resources: [
        { name: 'MDN Web Docs', url: 'https://developer.mozilla.org', type: 'Reference' },
        { name: 'web.dev', url: 'https://web.dev', type: 'Performance' },
        { name: 'The Odin Project', url: 'https://theodinproject.com', type: 'Curriculum' },
        { name: 'Next.js Learn', url: 'https://nextjs.org/learn', type: 'Course' }
      ]
    },
    mentorAdvice: [
      { question: 'Should I learn frameworks right away?', answer: 'Spend a few weeks mastering plain HTML, CSS Grid/Flexbox, and DOM JavaScript first — every framework becomes 10x easier once the fundamentals click.' }
    ]
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    icon: '🧩',
    tagline: 'Craft fast, accessible, interactive browser interfaces',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899, #F43F5E)',
    skills: [
      { name: 'React / Vue / Next.js', level: 95, category: 'core' },
      { name: 'TypeScript', level: 90, category: 'core' },
      { name: 'Modern CSS (Grid, Animations, Tokens)', level: 94, category: 'core' },
      { name: 'State Management (Redux / Zustand)', level: 88, category: 'fundamental' },
      { name: 'Accessibility (WCAG / ARIA)', level: 86, category: 'fundamental' },
      { name: 'Web Performance & Core Web Vitals', level: 85, category: 'advanced' },
      { name: 'Testing (Vitest / Playwright)', level: 82, category: 'tools' },
      { name: 'Design Systems & Figma Handoff', level: 84, category: 'tools' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 550000, label: '₹5.5L' },
      { year: 'Year 2', salary: 1000000, label: '₹10L' },
      { year: 'Year 4', salary: 1800000, label: '₹18L' },
      { year: 'Year 6', salary: 3000000, label: '₹30L' },
      { year: 'Year 8', salary: 4200000, label: '₹42L' },
      { year: 'Year 10+', salary: 6000000, label: '₹60L+' }
    ],
    companies: [
      { name: 'Figma', logo: '🎨', type: 'Design Tool' },
      { name: 'Linear', logo: '🟣', type: 'Product' },
      { name: 'CRED', logo: '💳', type: 'Indian Fintech' },
      { name: 'Swiggy', logo: '🟠', type: 'Indian Tech' },
      { name: 'Atlassian', logo: '🔹', type: 'Product' },
      { name: 'Airbnb', logo: '🏠', type: 'Product' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Review Figma specs & component PRs', icon: '🎨', duration: '45 min' },
      { time: '10:15 AM', activity: 'Build interactive UI & state flows', icon: '🧩', duration: '2.5 hrs' },
      { time: '1:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Optimize bundle size & 60fps animations', icon: '⚡', duration: '2 hrs' },
      { time: '4:00 PM', activity: 'Write Playwright & unit tests', icon: '✅', duration: '1.5 hrs' }
    ],
    projects: [
      { title: 'Interactive Data Table & Filters', description: 'Virtualized table supporting sorting, keyboard nav, and URL-synced filters.', difficulty: 'Intermediate', tech: ['React', 'TypeScript', 'CSS Grid'] },
      { title: 'Accessible Component Library', description: 'Reusable modals, tabs, tooltips, and forms built with full ARIA support.', difficulty: 'Intermediate', tech: ['React', 'Storybook', 'Vitest'] },
      { title: 'Collaborative Canvas Board', description: 'Smooth pan/zoom workspace with undo/redo history and optimistic state.', difficulty: 'Advanced', tech: ['React', 'Canvas API', 'Zustand'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Frontend Dev', description: 'Master React, CSS layout systems, and responsive UI.' },
      { year: 'Year 2-3', milestone: 'Frontend Engineer', description: 'Own complex flows, TypeScript architecture, and automated tests.' },
      { year: 'Year 4-5', milestone: 'Senior Frontend Engineer', description: 'Lead design systems, web vitals optimization, and mentoring.' },
      { year: 'Year 6-8', milestone: 'Staff UI Architect', description: 'Define frontend architecture and micro-frontend platforms.' },
      { year: 'Year 10+', milestone: 'Principal / Head of Frontend', description: 'Shape UI engineering quality across multiple product orgs.' }
    ],
    interviewPrep: {
      questions: [
        'How does React reconciliation work and when do keys matter?',
        'Explain event delegation, bubbling, and capturing in the DOM.',
        'How do you debug memory leaks or unnecessary re-renders in React?',
        'Design an autocomplete search input with debouncing and race-condition handling.'
      ],
      tips: [
        'Practice building UI widgets (modals, tabs, debounced search) without libraries',
        'Profile render flamegraphs in React DevTools',
        'Treat keyboard navigation and contrast as first-class requirements'
      ],
      resources: [
        { name: 'React Docs', url: 'https://react.dev', type: 'Reference' },
        { name: 'Josh Comeau Blog', url: 'https://joshwcomeau.com', type: 'CSS & React' },
        { name: 'Patterns.dev', url: 'https://patterns.dev', type: 'Architecture' },
        { name: 'GreatFrontEnd', url: 'https://greatfrontend.com', type: 'Interview Prep' }
      ]
    },
    mentorAdvice: [
      { question: 'How do I stand out as a frontend candidate?', answer: 'Build polished, fast, accessible interfaces where every hover state, loading skeleton, and keyboard shortcut feels intentional.' }
    ]
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    icon: '🗄️',
    tagline: 'Engineer reliable APIs, databases, and distributed services',
    color: '#0EA5E9',
    gradient: 'linear-gradient(135deg, #0EA5E9, #2563EB)',
    skills: [
      { name: 'Node.js / Go / Python / Java', level: 94, category: 'core' },
      { name: 'PostgreSQL & Query Optimization', level: 92, category: 'core' },
      { name: 'REST, GraphQL & gRPC APIs', level: 90, category: 'core' },
      { name: 'Redis Caching & Message Queues', level: 86, category: 'advanced' },
      { name: 'Authentication (JWT / OAuth2)', level: 88, category: 'fundamental' },
      { name: 'System Design & Scalability', level: 85, category: 'fundamental' },
      { name: 'Docker & CI/CD', level: 84, category: 'tools' },
      { name: 'Observability & Logging', level: 80, category: 'tools' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 650000, label: '₹6.5L' },
      { year: 'Year 2', salary: 1150000, label: '₹11.5L' },
      { year: 'Year 4', salary: 2100000, label: '₹21L' },
      { year: 'Year 6', salary: 3400000, label: '₹34L' },
      { year: 'Year 8', salary: 4800000, label: '₹48L' },
      { year: 'Year 10+', salary: 6800000, label: '₹68L+' }
    ],
    companies: [
      { name: 'Stripe', logo: '🟣', type: 'Fintech' },
      { name: 'Razorpay', logo: '🔷', type: 'Indian Fintech' },
      { name: 'Amazon', logo: '🟠', type: 'FAANG' },
      { name: 'Zerodha', logo: '🟦', type: 'Indian Fintech' },
      { name: 'Uber', logo: '⬛', type: 'Mobility' },
      { name: 'Postman', logo: '🟧', type: 'API Platform' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Check API p99 latency & error dashboards', icon: '📊', duration: '30 min' },
      { time: '10:00 AM', activity: 'Design schemas & implement service endpoints', icon: '🗄️', duration: '2.5 hrs' },
      { time: '1:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Database indexing & background job workers', icon: '⚙️', duration: '2 hrs' },
      { time: '4:00 PM', activity: 'Load testing & architecture RFC reviews', icon: '📝', duration: '1.5 hrs' }
    ],
    projects: [
      { title: 'Rate-Limited URL Shortener', description: 'High-throughput service with Redis token bucket limiting and analytics.', difficulty: 'Intermediate', tech: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'] },
      { title: 'Idempotent Payment Ledger', description: 'ACID-safe double-entry ledger supporting webhook retries and audit trails.', difficulty: 'Advanced', tech: ['Go', 'PostgreSQL', 'Kafka', 'Docker'] },
      { title: 'Distributed Job Queue', description: 'Worker pool handling retries, dead-letter queues, and scheduled cron tasks.', difficulty: 'Advanced', tech: ['Python', 'Redis', 'FastAPI', 'Prometheus'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Backend Developer', description: 'Build CRUD APIs, relational schemas, auth, and integration tests.' },
      { year: 'Year 2-3', milestone: 'Backend Engineer', description: 'Own caching, async queues, and high-reliability microservices.' },
      { year: 'Year 4-5', milestone: 'Senior Backend Engineer', description: 'Architect distributed systems, sharding, and zero-downtime migrations.' },
      { year: 'Year 6-8', milestone: 'Staff / Principal Engineer', description: 'Lead platform reliability, throughput scale, and technical governance.' },
      { year: 'Year 10+', milestone: 'Distinguished Engineer / CTO', description: 'Define core infrastructure architecture across the enterprise.' }
    ],
    interviewPrep: {
      questions: [
        'How do database indexes (B-Tree) speed up reads and slow down writes?',
        'Design an idempotent webhook delivery system.',
        'Explain database isolation levels and preventing race conditions.',
        'How would you design a distributed rate limiter across multiple nodes?'
      ],
      tips: [
        'Learn SQL EXPLAIN ANALYZE — slow query debugging is tested everywhere',
        'Understand HTTP status codes, retries, timeouts, and circuit breakers',
        'Practice drawing sequence and data-flow diagrams cleanly'
      ],
      resources: [
        { name: 'Designing Data-Intensive Apps', url: 'https://dataintensive.net', type: 'Book' },
        { name: 'Use The Index, Luke', url: 'https://use-the-index-luke.com', type: 'Databases' },
        { name: 'Roadmap.sh Backend', url: 'https://roadmap.sh/backend', type: 'Roadmap' },
        { name: 'ByteByteGo', url: 'https://bytebytego.com', type: 'System Design' }
      ]
    },
    mentorAdvice: [
      { question: 'Which backend language should I pick?', answer: 'Pick one ecosystem and go deep: Node.js/TypeScript or Python for speed, Go or Java for high-concurrency enterprise services. Distributed systems fundamentals transfer across all of them.' }
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    icon: '📉',
    tagline: 'Transform business metrics into clear stories and dashboards',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    skills: [
      { name: 'SQL (Joins, CTEs, Window Functions)', level: 96, category: 'core' },
      { name: 'Excel / Google Sheets', level: 94, category: 'core' },
      { name: 'Power BI / Tableau / Looker', level: 92, category: 'core' },
      { name: 'Python (Pandas / NumPy)', level: 82, category: 'tools' },
      { name: 'Business Metrics & Funnel Analysis', level: 90, category: 'fundamental' },
      { name: 'Hypothesis & A/B Testing', level: 84, category: 'fundamental' },
      { name: 'Data Cleaning & ETL', level: 85, category: 'tools' },
      { name: 'Executive Storytelling', level: 88, category: 'advanced' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 480000, label: '₹4.8L' },
      { year: 'Year 2', salary: 850000, label: '₹8.5L' },
      { year: 'Year 4', salary: 1500000, label: '₹15L' },
      { year: 'Year 6', salary: 2300000, label: '₹23L' },
      { year: 'Year 8', salary: 3400000, label: '₹34L' },
      { year: 'Year 10+', salary: 4800000, label: '₹48L+' }
    ],
    companies: [
      { name: 'Swiggy', logo: '🟠', type: 'Indian Tech' },
      { name: 'Zomato', logo: '🔴', type: 'Indian Tech' },
      { name: 'Deloitte', logo: '🔷', type: 'Consulting' },
      { name: 'Flipkart', logo: '🟡', type: 'E-Commerce' },
      { name: 'McKinsey', logo: '🟦', type: 'Analytics' },
      { name: 'Paytm', logo: '🔵', type: 'Fintech' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Refresh daily KPI & retention dashboards', icon: '📉', duration: '45 min' },
      { time: '10:15 AM', activity: 'Write SQL queries for funnel drop-offs', icon: '🗄️', duration: '2 hrs' },
      { time: '1:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Build Power BI / Tableau stakeholder views', icon: '📊', duration: '2 hrs' },
      { time: '4:00 PM', activity: 'Present insights & experiment readouts', icon: '📢', duration: '1.5 hrs' }
    ],
    projects: [
      { title: 'E-Commerce Cohort Retention Study', description: 'SQL + Power BI dashboard tracking customer LTV, churn, and repeat purchase rates.', difficulty: 'Beginner', tech: ['SQL', 'Power BI', 'Excel'] },
      { title: 'Marketing Attribution Deep Dive', description: 'Channel ROI breakdown identifying highest-converting acquisition funnels.', difficulty: 'Intermediate', tech: ['SQL', 'Python', 'Tableau'] },
      { title: 'Supply Chain Operations Tracker', description: 'Automated executive KPI report flagging delivery bottlenecks across regions.', difficulty: 'Advanced', tech: ['SQL', 'Python', 'Looker Studio'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Data Analyst', description: 'Master SQL window functions, Excel modeling, and BI dashboards.' },
      { year: 'Year 2-3', milestone: 'Business / Product Analyst', description: 'Partner directly with product managers on experiments and growth KPIs.' },
      { year: 'Year 4-5', milestone: 'Senior Data Analyst', description: 'Own company-wide metric definitions and strategic analytics deep dives.' },
      { year: 'Year 6-8', milestone: 'Analytics Manager', description: 'Lead a team of analysts driving revenue and retention initiatives.' },
      { year: 'Year 10+', milestone: 'Head of Business Intelligence', description: 'Shape enterprise analytics strategy and executive decision-making.' }
    ],
    interviewPrep: {
      questions: [
        'Write a SQL query using window functions to rank top 3 products per category.',
        'Order volume dropped 15% yesterday — walk through your root-cause checklist.',
        'Difference between INNER JOIN, LEFT JOIN, and COALESCE edge cases?',
        'How do you decide which chart type fits a business metric?'
      ],
      tips: [
        'Practice SQL window functions (ROW_NUMBER, LAG, LEAD) daily',
        'Every portfolio project should end with 3 concrete business recommendations',
        'Always verify data anomalies before presenting insights'
      ],
      resources: [
        { name: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial', type: 'Practice' },
        { name: 'DataLemur', url: 'https://datalemur.com', type: 'Interview Prep' },
        { name: 'Storytelling with Data', url: 'https://storytellingwithdata.com', type: 'Design' },
        { name: 'Maven Analytics', url: 'https://mavenanalytics.io', type: 'Projects' }
      ]
    },
    mentorAdvice: [
      { question: 'Is Data Analyst a good entry point into data?', answer: 'Yes! Strong SQL, Excel, and clear business communication can land you an analyst role faster than ML, and gives you a huge edge if you grow into Product Analytics or Data Science.' }
    ]
  },
  {
    id: 'video-editor',
    title: 'Video & Content Editor',
    icon: '🎬',
    tagline: 'Shape pacing, motion, and sound into unforgettable stories',
    color: '#D04060',
    gradient: 'linear-gradient(135deg, #D04060, #F59E0B)',
    skills: [
      { name: 'Premiere Pro / Final Cut Pro', level: 95, category: 'core' },
      { name: 'DaVinci Resolve (Color Grading)', level: 88, category: 'core' },
      { name: 'After Effects & Motion Graphics', level: 86, category: 'advanced' },
      { name: 'Storytelling, Pacing & Hooks', level: 94, category: 'fundamental' },
      { name: 'Sound Design & Audio Mixing', level: 88, category: 'core' },
      { name: 'Short-Form Retention Editing', level: 92, category: 'core' },
      { name: 'Media Management & Proxy Workflows', level: 82, category: 'tools' },
      { name: 'Thumbnail & Visual Framing', level: 80, category: 'fundamental' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 400000, label: '₹4L' },
      { year: 'Year 2', salary: 750000, label: '₹7.5L' },
      { year: 'Year 4', salary: 1400000, label: '₹14L' },
      { year: 'Year 6', salary: 2200000, label: '₹22L' },
      { year: 'Year 8', salary: 3200000, label: '₹32L' },
      { year: 'Year 10+', salary: 4500000, label: '₹45L+' }
    ],
    companies: [
      { name: 'Netflix Studio', logo: '🔴', type: 'Streaming' },
      { name: 'YouTube Creators', logo: '▶️', type: 'Creator Media' },
      { name: 'Red Chillies', logo: '🎬', type: 'Post-Production' },
      { name: 'Pocket Aces', logo: '🟣', type: 'Digital Media' },
      { name: 'CRED Studio', logo: '💳', type: 'Brand Film' },
      { name: 'Zomato Media', logo: '🍅', type: 'Brand Studio' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Ingest footage, generate proxies & sync audio', icon: '🎞️', duration: '1 hr' },
      { time: '10:30 AM', activity: 'A-roll narrative assembly & hook pacing', icon: '✂️', duration: '2.5 hrs' },
      { time: '1:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'B-roll, motion callouts & SFX layering', icon: '🎬', duration: '2.5 hrs' },
      { time: '4:30 PM', activity: 'Color grade in Resolve & export revisions', icon: '🎨', duration: '1.5 hrs' }
    ],
    projects: [
      { title: '60-Second High-Retention Reel', description: 'Dynamic hook, kinetic typography, SFX risers, and seamless transitions.', difficulty: 'Beginner', tech: ['Premiere Pro', 'After Effects', 'Audition'] },
      { title: '10-Minute Documentary Essay', description: 'Story-driven YouTube edit with structured acts, archival clips, and music beds.', difficulty: 'Intermediate', tech: ['DaVinci Resolve', 'Sound Design', 'Storyboarding'] },
      { title: 'Brand Launch Commercial Package', description: 'Multi-aspect deliverables (16:9, 9:16, 1:1) with custom motion titles and grade.', difficulty: 'Advanced', tech: ['After Effects', 'DaVinci Resolve', 'Frame.io'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'Junior Video Editor', description: 'Master timeline shortcuts, clean audio mixing, and fast assembly cuts.' },
      { year: 'Year 2-3', milestone: 'Lead Content / Post Editor', description: 'Own YouTube, commercial, or brand storytelling end-to-end.' },
      { year: 'Year 4-5', milestone: 'Senior Editor & Motion Lead', description: 'Direct visual tone, color pipelines, and junior editors.' },
      { year: 'Year 6-8', milestone: 'Post-Production Supervisor', description: 'Manage studio workflows, budgets, and multi-channel video output.' },
      { year: 'Year 10+', milestone: 'Creative Director / Agency Founder', description: 'Run a production agency or direct flagship brand & film campaigns.' }
    ],
    interviewPrep: {
      questions: [
        'How do you structure the first 5 seconds of a video to maximize retention?',
        'Walk through your audio-mixing chain (dialogue, music ducking, SFX).',
        'How do you manage 4K RAW footage cleanly on tight turnaround deadlines?',
        'Critique a slow segment and explain three cuts you would make to tighten pacing.'
      ],
      tips: [
        'Keep a crisp 60-second showreel showing range: pacing, sound, motion, color',
        'Great sound design makes average footage feel cinematic',
        'Study retention graphs from real creators to understand viewer drop-offs'
      ],
      resources: [
        { name: 'DaVinci Resolve Training', url: 'https://blackmagicdesign.com/products/davinciresolve/training', type: 'Course' },
        { name: 'Frame.io Insider', url: 'https://blog.frame.io', type: 'Workflow' },
        { name: 'School of Motion', url: 'https://schoolofmotion.com', type: 'Motion' },
        { name: 'This Guy Edits', url: 'https://youtube.com', type: 'Storytelling' }
      ]
    },
    mentorAdvice: [
      { question: 'How do I land my first editing clients?', answer: 'Re-edit a 45-second segment of a creator or startup you admire and send them a private link showing how your pacing boosts clarity and watch time.' }
    ]
  },
  {
    id: 'vibe-coding',
    title: 'Vibe Coding Builder',
    icon: '✨',
    tagline: 'Turn ideas into shipped products fast with AI-native workflows',
    color: '#D04060',
    gradient: 'linear-gradient(135deg, #D04060, #EBB956)',
    skills: [
      { name: 'AI Coding Agents (Cursor / Claude / Antigravity)', level: 96, category: 'core' },
      { name: 'Prompting, Context & Spec Writing', level: 95, category: 'core' },
      { name: 'React / Next.js & Tailwind CSS', level: 88, category: 'core' },
      { name: 'Supabase / Firebase / REST APIs', level: 85, category: 'tools' },
      { name: 'Code Review & Bug Verification', level: 90, category: 'fundamental' },
      { name: 'UI Taste & Rapid Prototyping', level: 92, category: 'fundamental' },
      { name: 'Git, Env Secrets & Safe Deploys', level: 86, category: 'tools' },
      { name: 'Product Shipping & User Loops', level: 88, category: 'advanced' }
    ],
    salaryGrowth: [
      { year: 'Fresher', salary: 600000, label: '₹6L' },
      { year: 'Year 2', salary: 1200000, label: '₹12L' },
      { year: 'Year 4', salary: 2200000, label: '₹22L' },
      { year: 'Year 6', salary: 3500000, label: '₹35L' },
      { year: 'Year 8', salary: 5000000, label: '₹50L' },
      { year: 'Year 10+', salary: 7500000, label: '₹75L+' }
    ],
    companies: [
      { name: 'Vercel', logo: '▲', type: 'AI & Web' },
      { name: 'Replit', logo: '🟠', type: 'AI DevTools' },
      { name: 'Cursor / Anysphere', logo: '⚡', type: 'AI DevTools' },
      { name: 'YC Startups', logo: '🚀', type: 'Early Stage' },
      { name: 'Supabase', logo: '🟢', type: 'Backend' },
      { name: 'Indie SaaS', logo: '💎', type: 'Bootstrapped' }
    ],
    dailyRoutine: [
      { time: '9:30 AM', activity: 'Write clear product spec & edge-case checklist', icon: '📝', duration: '45 min' },
      { time: '10:15 AM', activity: 'Orchestrate AI coding agents across UI & API', icon: '✨', duration: '2.5 hrs' },
      { time: '1:00 PM', activity: 'Lunch break', icon: '🍱', duration: '1 hr' },
      { time: '2:00 PM', activity: 'Verify auth, security, & browser UX flows', icon: '🔍', duration: '2 hrs' },
      { time: '4:00 PM', activity: 'Ship to production & talk to early users', icon: '🚀', duration: '1.5 hrs' }
    ],
    projects: [
      { title: 'Weekend Micro-SaaS MVP', description: 'Ship a live utility tool with auth, saved state, and clean UI in 48 hours.', difficulty: 'Beginner', tech: ['React', 'Supabase', 'Cursor', 'Vercel'] },
      { title: 'AI Workflow Automation Studio', description: 'Interactive dashboard orchestrating APIs, webhooks, and prompt templates.', difficulty: 'Intermediate', tech: ['Next.js', 'TypeScript', 'OpenAI API'] },
      { title: 'Full-Stack Production Product', description: 'Multi-user web app with automated browser tests, security rules, and analytics.', difficulty: 'Advanced', tech: ['Next.js', 'PostgreSQL', 'Playwright', 'CI/CD'] }
    ],
    timeline: [
      { year: 'Year 1', milestone: 'AI-Native Prototype Builder', description: 'Ship 10+ working web apps and master debugging AI-generated code.' },
      { year: 'Year 2-3', milestone: 'Product Engineer', description: 'Combine product intuition, design taste, and full-stack AI velocity.' },
      { year: 'Year 4-5', milestone: 'Founding / Staff Product Engineer', description: 'Build entire v1 products solo or in 2-person teams.' },
      { year: 'Year 6-8', milestone: 'Head of Product Engineering', description: 'Scale AI-assisted engineering workflows across startup teams.' },
      { year: 'Year 10+', milestone: 'Solo Founder / Technical CEO', description: 'Launch and scale profitable software products rapidly.' }
    ],
    interviewPrep: {
      questions: [
        'How do you catch silent bugs or security leaks in AI-generated code?',
        'How do you structure context files and specs so AI agents stay consistent?',
        'Walk through debugging a broken production API state without guessing.',
        'What architectural decisions should humans always verify before shipping?'
      ],
      tips: [
        'Speed only matters if it works — always verify builds, auth rules, and edge cases',
        'Develop strong visual taste and read diffs carefully before accepting changes',
        'Ship real public links; live working products prove vibe-coding skill instantly'
      ],
      resources: [
        { name: 'Vercel v0', url: 'https://v0.dev', type: 'Prototyping' },
        { name: 'Supabase Docs', url: 'https://supabase.com/docs', type: 'Backend' },
        { name: 'Cursor Docs', url: 'https://docs.cursor.com', type: 'Workflow' },
        { name: 'Indie Hackers', url: 'https://indiehackers.com', type: 'Shipping' }
      ]
    },
    mentorAdvice: [
      { question: 'Do I still need to understand code if I vibe code?', answer: '100% yes! AI writes the first draft fast, but understanding data flow, auth, APIs, and debugging is what turns a fragile demo into a real product.' }
    ]
  }
];

export const testimonials = [
  {
    name: 'Shivam Garg',
    role: 'SDE II at Google',
    initials: 'SG',
    text: 'Future Forge helped me visualize my entire career path as a software engineer. The skills roadmap and interview prep were game-changers!'
  },
  {
    name: 'Leeladhar',
    role: 'Data Scientist at Netflix',
    initials: 'LE',
    text: 'I was confused between data science and software engineering. The simulator showed me exactly what each day looks like. Now I love my career!'
  },
  {
    name: 'Mukul Mittal',
    role: 'UX Lead at CRED',
    initials: 'MM',
    text: 'The career timeline feature gave me a clear 10-year plan. I could see the exact milestones I needed to hit. Incredibly motivating!'
  },
  {
    name: 'Ranveer Singh',
    role: 'Cloud Architect at AWS',
    initials: 'RS',
    text: 'From certification paths to salary expectations, Future Forge had everything. It is like having a senior mentor in your pocket.'
  }
];
