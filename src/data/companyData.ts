import { CompanyInfo, TargetRoleConfig, CompanyPrepBrief } from '../types/company';

export const POPULAR_COMPANIES: CompanyInfo[] = [
  {
    id: 'google',
    name: 'Google',
    industry: 'Technology & Internet',
    description: 'Multinational technology company focusing on search, cloud computing, AI, consumer hardware, and software.',
    hq: 'Mountain View, CA',
    employeeCount: '180,000+',
    logoBgColor: 'bg-red-500/10 text-red-600 border-red-500/30',
    typicalProcess: [
      'Recruiter Screen (30 mins)',
      'Technical / Domain Phone Screen (45-60 mins)',
      'Onsite Round 1: Coding & Data Structures',
      'Onsite Round 2: System Architecture & Distributed Systems',
      'Onsite Round 3: Domain Specialization / Algorithmic Thinking',
      'Onsite Round 4: Googleyness & Leadership (Behavioral)'
    ],
    behavioralCulture: 'Googleyness & Leadership: Navigating ambiguity, ethical decision-making, intellectual humility, team collaboration, doing the right thing, and striving for high impact.',
    interviewPrepCategories: [
      'Algorithmic Complexity & Optimization',
      'System Architecture at Scale',
      'Googleyness & Cultural Fit',
      'Data Structures & Graph Traversal',
      'Open-Ended Problem Solving'
    ],
    commonRoles: [
      'Software Engineer',
      'Software Engineer Intern',
      'Product Manager',
      'Site Reliability Engineer (SRE)',
      'Data Scientist',
      'UX Designer',
      'Technical Program Manager'
    ],
    keySkills: [
      'Algorithms & Complexity',
      'System Design (Scale & Latency)',
      'Analytical Reasoning',
      'Googleyness & Ownership',
      'Communication & Clarification'
    ],
    focusAreas: [
      'Time & Space Complexity Analysis',
      'Handling Unclear Edge Cases',
      'Distributed Systems Trade-offs',
      'STAR Behavioral Storytelling'
    ],
    interviewTips: [
      'Ask clarifying questions before coding or jumping to solutions.',
      'Always state your runtime complexity (Big-O) and memory overhead.',
      'For Googleyness, emphasize how you support teammates and handle ambiguous priorities.'
    ],
    sampleQuestionThemes: [
      'Scalable system design for multi-region indexing',
      'Graph algorithms & dynamic programming optimization',
      'Handling disagreement with cross-functional stakeholders'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'amazon',
    name: 'Amazon',
    industry: 'E-Commerce & Cloud Computing (AWS)',
    description: 'Global leader in e-commerce, cloud infrastructure (AWS), logistics, digital streaming, and artificial intelligence.',
    hq: 'Seattle, WA',
    employeeCount: '1,500,000+',
    logoBgColor: 'bg-amber-500/10 text-amber-600 border-amber-500/30',
    typicalProcess: [
      'Online Assessment (OA) / Coding Test',
      'Technical Phone Screen (45 mins)',
      'Onsite Loop: 4-5 Interviews',
      'Bar Raiser Interview (Focus on Amazon Leadership Principles)',
      'System Architecture / Object-Oriented Design Round',
      'Deep Dive Behavioral Rounds (2 LP questions per interview)'
    ],
    behavioralCulture: '16 Leadership Principles: Customer Obsession, Ownership, Invent and Simplify, Are Right A Lot, Hire and Develop the Best, Insist on the Highest Standards, Think Big, Bias for Action, Frugality, Earn Trust, Dive Deep, Have Backbone; Disagree and Commit, Deliver Results, Strive to be Earth’s Best Employer, Success and Scale Bring Broad Responsibility.',
    interviewPrepCategories: [
      'Amazon 16 Leadership Principles (STAR)',
      'Object-Oriented Design & Clean Architecture',
      'System Design & AWS Services',
      'Operational Excellence & Scalability',
      'Bar Raiser Behavioral Rigor'
    ],
    commonRoles: [
      'Software Development Engineer (SDE I / II / Sr)',
      'AWS Solutions Architect',
      'Product Manager - Technical (PM-T)',
      'Operations Manager',
      'Data Engineer',
      'Financial Analyst'
    ],
    keySkills: [
      'Leadership Principles (STAR Format)',
      'Customer Obsession & Metric Focus',
      'System Design & AWS Components',
      'Clean Code & Refactoring',
      'Data-Driven Decision Making'
    ],
    focusAreas: [
      'Preparing 2 STAR stories for every Leadership Principle',
      'Object-Oriented Design Patterns',
      'Trade-offs between speed and frugality',
      'Handling high-severity operational incidents'
    ],
    interviewTips: [
      'Structure every behavioral answer strictly using Situation, Task, Action, and Result with quantitative metrics.',
      'Emphasize your personal individual contribution ("I did X", not just "We did X").',
      'Expect deep follow-up questions testing your claims and metric details.'
    ],
    sampleQuestionThemes: [
      'Tell me about a time you made a decision without sufficient data (Bias for Action)',
      'Describe a situation where you had to push back on a deadline to uphold high quality (Highest Standards)',
      'Design a resilient distributed queue system like AWS SQS'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    industry: 'Software & Cloud Services (Azure)',
    description: 'Technology pioneer behind Windows, Office 365, Azure Cloud, Xbox, and enterprise AI tools.',
    hq: 'Redmond, WA',
    employeeCount: '220,000+',
    logoBgColor: 'bg-blue-500/10 text-blue-600 border-blue-500/30',
    typicalProcess: [
      'Recruiter / HR Screening',
      'Technical Screening Call (45 mins)',
      'Onsite Round 1: Coding & Data Structures',
      'Onsite Round 2: System Architecture & Azure Integration',
      'Onsite Round 3: Problem Solving & Design',
      'As-Appropriate (AA) Interviewer Round (Senior Leader Assessment)'
    ],
    behavioralCulture: 'Growth Mindset: Continuous learning, inclusion, customer empathy, collaboration across teams, and learning from failure.',
    interviewPrepCategories: [
      'System Design & Cloud Microservices',
      'Data Structures & Algorithm Fundamentals',
      'Growth Mindset & Behavioral Stories',
      'Object-Oriented Programming (C# / C++ / TypeScript)',
      'Cross-Team Collaboration'
    ],
    commonRoles: [
      'Software Engineer',
      'Software Engineer Intern',
      'Program Manager / Product Manager',
      'Cloud Solution Architect',
      'Data Scientist',
      'UX Researcher'
    ],
    keySkills: [
      'Cloud Architecture & Microservices',
      'Clean Code & Maintainability',
      'Growth Mindset & Empathy',
      'System Diagnostics & Debugging',
      'Customer-Centric Engineering'
    ],
    focusAreas: [
      'Demonstrating resilience when facing setbacks',
      'Scalable cloud software architecture',
      'Clean maintainable code design',
      'Collaborative problem solving'
    ],
    interviewTips: [
      'Emphasize how you learn from mistakes and apply user feedback continuously.',
      'Write clean, readable, modular code with good variable names and comments.',
      'Show curiosity and willingness to collaborate during problem solving.'
    ],
    sampleQuestionThemes: [
      'Describe a time you failed to meet a goal and what you learned (Growth Mindset)',
      'Design a scalable cloud storage system like Azure Blob Storage',
      'Coding: Binary tree traversals and string manipulation algorithms'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'meta',
    name: 'Meta',
    industry: 'Social Technology & AI',
    description: 'Social networking and technology conglomerate operating Facebook, Instagram, WhatsApp, Messenger, and Reality Labs.',
    hq: 'Menlo Park, CA',
    employeeCount: '70,000+',
    logoBgColor: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/30',
    typicalProcess: [
      'Recruiter Screen (15-20 mins)',
      'Technical Screening (Coding - 45 mins)',
      'Onsite Coding Round 1 (2 coding problems - 45 mins)',
      'Onsite Coding Round 2 (2 coding problems - 45 mins)',
      'Onsite System Design Round (API / Product / Systems - 45 mins)',
      'Onsite Behavioral / Culture Round ("Behavioral & Leadership" - 45 mins)'
    ],
    behavioralCulture: 'Meta Core Values: Move Fast, Focus on Long-Term Impact, Build Awesome Things, Be Open, Be Bold, Live in the Future.',
    interviewPrepCategories: [
      'Rapid Bug-Free Coding under Time Pressure',
      'Product & System Architecture Design',
      'Move Fast & Execution Mechanics',
      'High-Throughput Mobile & Web Systems',
      'Cross-Functional Impact & Drive'
    ],
    commonRoles: [
      'Software Engineer (E3 / E4 / E5 / E6)',
      'Production Engineer',
      'Product Manager',
      'Data Engineer',
      'Research Scientist (AI / ML)',
      'Product Designer'
    ],
    keySkills: [
      'Fast, Clean Bug-Free Implementation',
      'System Design for Billions of Users',
      'Data-Driven Decision Making',
      'Bias for Speed & Impact',
      'Ownership & Execution'
    ],
    focusAreas: [
      'Solving 2 algorithmic questions smoothly in 45 minutes',
      'Designing systems handling massive feed / notification loads',
      'Behavioral stories demonstrating speed and high impact',
      'Trade-offs between rapid shipping and architecture technical debt'
    ],
    interviewTips: [
      'Meta coding rounds require high speed — practice producing clean, working code quickly.',
      'In system design, jump straight to high-level architecture and data models.',
      'Highlight how you unblock yourself and drive projects autonomously.'
    ],
    sampleQuestionThemes: [
      'Design News Feed ranking and real-time messaging synchronization',
      'Rapid array & string optimization algorithms',
      'Tell me about a time you pushed a project forward despite obstacles'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'apple',
    name: 'Apple',
    industry: 'Consumer Electronics & Software',
    description: 'Premier consumer hardware and software company creating iPhone, Mac, iPad, Apple Watch, iOS, and macOS.',
    hq: 'Cupertino, CA',
    employeeCount: '160,000+',
    logoBgColor: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30',
    typicalProcess: [
      'Recruiter Phone Screen',
      'Technical Phone Screen with Hiring Manager / Senior Engineer',
      'Onsite / Virtual Loop: 5-7 Interviews with specific team members',
      'Technical Deep-Dive into Past Projects & Code Architecture',
      'Domain Expertise Round (Hardware / Embedded / iOS / System)',
      'Behavioral & Excellence Assessment'
    ],
    behavioralCulture: 'Excellence & Craftsmanship: Uncompromising quality, obsession with detail, user privacy, deep domain expertise, and passion for the product.',
    interviewPrepCategories: [
      'Low-Level Systems & Memory Management',
      'Excellence & Attention to Detail',
      'Product UX & Hardware/Software Synergy',
      'Deep Technical Domain Mastery',
      'Privacy & Security First Engineering'
    ],
    commonRoles: [
      'Software Engineer (iOS / macOS / Systems)',
      'Hardware Engineer',
      'Engineering Program Manager (EPM)',
      'Machine Learning Engineer',
      'Product Designer',
      'Quality QA Engineer'
    ],
    keySkills: [
      'Deep Domain Knowledge',
      'Attention to Detail & Polish',
      'Low-Level Systems Thinking',
      'User Experience Empathy',
      'Passion for Quality & Craft'
    ],
    focusAreas: [
      'Explaining precise details of past technical achievements',
      'Memory management, concurrency, and performance tuning',
      'Cross-functional alignment with hardware/software teams',
      'User privacy tradeoffs'
    ],
    interviewTips: [
      'Apple interviews are team-specific — research the exact group and product domain thoroughly.',
      'Demonstrate deep passion for crafting flawless user experiences.',
      'Be prepared to defend every line of code and technical decision on your resume.'
    ],
    sampleQuestionThemes: [
      'Walk me through the exact memory layout and thread locking in your last application',
      'How do you balance high feature performance with battery consumption?',
      'Tell me about a time you refused to compromise on product quality'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'netflix',
    name: 'Netflix',
    industry: 'Entertainment & Streaming',
    description: 'Leading global streaming service providing movies, TV series, interactive games, and entertainment technology.',
    hq: 'Los Gatos, CA',
    employeeCount: '12,000+',
    logoBgColor: 'bg-red-600/10 text-red-600 border-red-600/30',
    typicalProcess: [
      'Recruiter Screen',
      'Technical Screen with Senior / Staff Engineer',
      'Onsite Round 1: High-Level System Architecture & Microservices',
      'Onsite Round 2: Deep Technical & Code Review',
      'Onsite Round 3: Culture & Value Alignment (Director / VP)',
      'Onsite Round 4: Cross-Functional Partnership'
    ],
    behavioralCulture: 'Freedom & Responsibility Culture Memo: Highly aligned, loosely coupled, context not control, stunning colleagues, candidate context, high performance bar, candid feedback.',
    interviewPrepCategories: [
      'High-Scale Microservices & Chaos Engineering',
      'Netflix Culture & Freedom/Responsibility',
      'Global Video Delivery & Edge Architectures',
      'Candid Feedback & High Autonomy',
      'Senior Engineering Judgment'
    ],
    commonRoles: [
      'Senior Software Engineer (UI / Backend / Platform)',
      'Staff Software Engineer',
      'Product Manager',
      'Data Scientist / Analytics Lead',
      'Security Engineer'
    ],
    keySkills: [
      'Senior Engineering Judgment',
      'Microservices & Global Resilience',
      'Freedom & Responsibility Mindset',
      'Candid & Direct Communication',
      'Context over Control'
    ],
    focusAreas: [
      'Demonstrating senior autonomy without needing management oversight',
      'Designing globally distributed fault-tolerant systems',
      'Giving and receiving difficult constructive feedback',
      'Optimizing user playback latencies'
    ],
    interviewTips: [
      'Read the official Netflix Culture Memo before your interview.',
      'Demonstrate high maturity, self-direction, and ability to handle feedback directly.',
      'Focus on high-availability design (multi-region active-active deployments).'
    ],
    sampleQuestionThemes: [
      'How do you decide between building a custom platform component versus adopting open source?',
      'Tell me about a time you gave tough feedback to a peer or leader',
      'Architect a global video streaming platform serving 250M concurrent users'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'nvidia',
    name: 'NVIDIA',
    industry: 'Semiconductors, AI Hardware & Accelerated Computing',
    description: 'Pioneer of GPUs, CUDA, AI supercomputing hardware, omniverse simulation, and autonomous vehicle platforms.',
    hq: 'Santa Clara, CA',
    employeeCount: '29,000+',
    logoBgColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30',
    typicalProcess: [
      'Recruiter Screening Call',
      'Technical Phone Screen (C++ / CUDA / Systems / Math)',
      'Onsite Loop: 4-5 Interviews focusing on domain depth',
      'Coding & Low-Level Memory Optimization',
      'Hardware / AI Compiler Architecture Round',
      'Behavioral & Speed of Light Execution'
    ],
    behavioralCulture: 'Speed of Light & Innovation: Flat structure, intellectual honesty, intense speed, high energy, first-principles problem solving, and zero tolerance for bureaucracy.',
    interviewPrepCategories: [
      'C++ Memory Models & CUDA Acceleration',
      'GPU & Parallel Hardware Architectures',
      'AI / LLM Model Optimization & Infrastructure',
      'First-Principles Engineering & Math',
      'Speed of Light Execution'
    ],
    commonRoles: [
      'Deep Learning Systems Engineer',
      'CUDA / C++ Software Engineer',
      'Hardware ASIC Engineer',
      'Autonomous Vehicle Engineer',
      'AI Research Scientist',
      'Product Manager - AI Infrastructure'
    ],
    keySkills: [
      'Parallel Programming & CUDA',
      'C++ & Hardware Architecture',
      'AI Inference & Training Acceleration',
      'First-Principles Physics & Math',
      'High Velocity Execution'
    ],
    focusAreas: [
      'Low-level cache locality and multi-threading',
      'Optimizing matrix multiplication and memory bandwidth',
      'Working under high execution velocity',
      'Solving complex hardware-software boundary issues'
    ],
    interviewTips: [
      'Be ready to dive deep into C++ internals, memory alignment, and concurrency.',
      'Demonstrate first-principles thinking when explaining complex hardware problems.',
      'Show excitement for AI infrastructure and accelerated computing.'
    ],
    sampleQuestionThemes: [
      'How would you optimize GPU kernel execution time for transformer inference?',
      'Explain thread synchronization and race condition prevention in C++',
      'Tell me about a time you solved a bottleneck using first-principles analysis'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'openai',
    name: 'OpenAI',
    industry: 'Artificial Intelligence & Large Language Models',
    description: 'AI research and deployment company behind ChatGPT, GPT-4, DALL-E, Sora, and frontier AGI development.',
    hq: 'San Francisco, CA',
    employeeCount: '1,500+',
    logoBgColor: 'bg-teal-500/10 text-teal-600 border-teal-500/30',
    typicalProcess: [
      'Recruiter Screen',
      'Technical Screen (45 mins - Practical AI / Systems Coding)',
      'Take-Home Assessment or Work Sample (optional)',
      'Onsite Round 1: AI Infrastructure & Model Systems',
      'Onsite Round 2: Complex Algorithmic / Systems Coding',
      'Onsite Round 3: Research / Engineering Deep Dive',
      'Onsite Round 4: Mission Alignment & Safety Culture'
    ],
    behavioralCulture: 'Mission-Driven AGI Safety & Scale: High intensity, extreme technical bar, curiosity, responsibility, rapid iteration, and commitment to safe AGI.',
    interviewPrepCategories: [
      'Distributed Model Training & Inference Infrastructure',
      'PyTorch / Python / C++ High Performance AI',
      'System Architecture for AI Workloads',
      'AGI Mission Alignment & Ethics',
      'Rapid Autonomous Execution'
    ],
    commonRoles: [
      'Member of Technical Staff (MTS) - Infrastructure',
      'Member of Technical Staff (MTS) - Research',
      'Applied AI Engineer',
      'Security Engineer',
      'Product Manager - Platform'
    ],
    keySkills: [
      'Distributed Systems & GPU Clusters',
      'PyTorch & Model Architectures',
      'High Throughput Low Latency APIs',
      'First-Principles AI Safety',
      'Intensity & Rapid Prototyping'
    ],
    focusAreas: [
      'Managing massive memory & compute bottlenecks',
      'Designing resilient token streaming architectures',
      'High personal intensity and problem-solving ownership',
      'Alignment with safe AI deployment'
    ],
    interviewTips: [
      'Be prepared for practical, hands-on coding and system architecture challenges.',
      'Demonstrate deep familiarity with Transformer models, KV caching, and distributed inference.',
      'Highlight your passion for pushing the boundaries of AI capabilities safely.'
    ],
    sampleQuestionThemes: [
      'Architect a low-latency LLM inference gateway handling streaming responses across thousands of GPUs',
      'How do you manage memory fragmentation in PyTorch during long context processing?',
      'Why are you driven to work on safe AGI development?'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'tesla',
    name: 'Tesla',
    industry: 'Automotive, Clean Energy & Robotics',
    description: 'Pioneer in electric vehicles, autonomous driving (FSD), energy storage (Powerwall), solar, and humanoid robotics (Optimus).',
    hq: 'Austin, TX',
    employeeCount: '140,000+',
    logoBgColor: 'bg-red-500/10 text-red-600 border-red-500/30',
    typicalProcess: [
      'Recruiter Phone Interview',
      'Technical Screening with Engineering Lead',
      'Technical Presentation / Project Deep-Dive Round',
      'Onsite / Virtual Loop: 4-6 Technical Interviews',
      'Extreme Problem Solving & Practical Test',
      'Hiring Manager / Director Approval'
    ],
    behavioralCulture: 'Extreme Ownership & First Principles: High urgency, hands-on engineering, zero fluff, hard work, eliminating unnecessary requirements, and fast innovation.',
    interviewPrepCategories: [
      'First-Principles Engineering & Cost Reduction',
      'Real-Time Embedded Systems & Computer Vision',
      'Extreme Ownership & High Urgency',
      'Practical Hands-On Problem Solving',
      'Manufacturing & Scaling Execution'
    ],
    commonRoles: [
      'Autopilot / Full Self-Driving (FSD) Engineer',
      'Firmware Engineer',
      'Software Engineer - Energy Platforms',
      'Mechanical / Manufacturing Engineer',
      'Supply Chain Analyst'
    ],
    keySkills: [
      'First Principles Problem Solving',
      'Real-Time Systems & Embedded C/C++',
      'Computer Vision & Sensor Fusion',
      'High Resilience Under Pressure',
      'Hands-On Execution'
    ],
    focusAreas: [
      'Eliminating unnecessary parts/processes',
      'Optimizing real-time embedded hardware constraints',
      'Handling high-stress deadlines with extreme ownership',
      'Fast iterative debugging'
    ],
    interviewTips: [
      'Be extremely direct, concise, and technical in your answers.',
      'Show that you are comfortable working hard and tackling unsolved physical/software problems.',
      'Apply first-principles thinking: break problems down to basic truths rather than reasoning by analogy.'
    ],
    sampleQuestionThemes: [
      'How would you debug a microsecond latency spike in a real-time vehicle controller CAN bus?',
      'Describe how you simplified a complex system by eliminating an unnecessary component',
      'Explain sensor fusion algorithms for combining camera and radar data'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'spotify',
    name: 'Spotify',
    industry: 'Audio Streaming & Digital Media',
    description: 'Leading global audio streaming platform offering millions of tracks, podcasts, and personalized recommendations.',
    hq: 'Stockholm, Sweden / New York, NY',
    employeeCount: '9,000+',
    logoBgColor: 'bg-emerald-600/10 text-emerald-600 border-emerald-600/30',
    typicalProcess: [
      'Recruiter Screen',
      'Technical Screen (Coding or Domain Specific)',
      'Onsite Round 1: Coding & Software Craftsmanship',
      'Onsite Round 2: System Architecture (Audio streaming / Recommendation)',
      'Onsite Round 3: Squad & Agile Collaboration (Spotify Model)',
      'Onsite Round 4: Values & Cultural Fit'
    ],
    behavioralCulture: 'Controlled Chaos & Spotify Model: Innovative, collaborative, sincere, passionate, playful, autonomous squads, fail-forward mentality.',
    interviewPrepCategories: [
      'Audio Streaming Protocols & Edge Caching',
      'Recommendation Engines & Collaborative Filtering',
      'Autonomous Squad Collaboration',
      'Mobile & Web UI Performance',
      'Data-Driven Product Development'
    ],
    commonRoles: [
      'Backend Engineer (Java / Python / C++)',
      'iOS / Android Engineer',
      'Data Scientist - Personalization',
      'Product Manager',
      'UX Designer'
    ],
    keySkills: [
      'High Performance Microservices',
      'Audio Streaming & Edge Infrastructure',
      'Agile Squad Dynamics',
      'Personalization & ML Data Pipelines',
      'Clean Code & Automated Testing'
    ],
    focusAreas: [
      'Low latency audio delivery and offline caching',
      'Working in cross-functional autonomous teams',
      'A/B testing and user metric analysis',
      'Clean modular system architecture'
    ],
    interviewTips: [
      'Emphasize your passion for user experience and audio product innovation.',
      'Highlight experiences working smoothly in agile squads and cross-functional setups.',
      'Demonstrate how you use data to validate feature success.'
    ],
    sampleQuestionThemes: [
      'Design a recommendation system for personalized daily music mixes',
      'How would you optimize audio buffering for intermittent mobile network connections?',
      'Tell me about a time you worked with a cross-functional squad to ship a feature'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'uber',
    name: 'Uber',
    industry: 'Mobility, Logistics & Delivery',
    description: 'Global mobility platform connecting riders with drivers, meal delivery (Uber Eats), freight, and micro-mobility.',
    hq: 'San Francisco, CA',
    employeeCount: '30,000+',
    logoBgColor: 'bg-slate-900/10 text-slate-900 dark:text-white border-slate-700/30',
    typicalProcess: [
      'Recruiter Phone Screen',
      'Technical Phone Screen (Coding & Algorithms)',
      'Onsite Loop: 4-5 Interviews',
      'Onsite Coding Round 1: Data Structures',
      'Onsite Coding Round 2: Algorithmic Problem Solving',
      'Onsite Architecture Round: Geospatial System Design',
      'Onsite Behavioral & Leadership Round'
    ],
    behavioralCulture: 'Go Get It & Great Minds Don’t Think Alike: Build with heart, stand for safety, execute with urgency, act like an owner.',
    interviewPrepCategories: [
      'Geospatial Indexing (H3 / QuadTree) & Routing',
      'Real-Time Dispatch & Matching Engines',
      'System Design under High Concurrency',
      'Execution & Operational Resilience',
      'Behavioral Ownership Stories'
    ],
    commonRoles: [
      'Software Engineer (Backend / Mobile / Systems)',
      'Data Engineer',
      'Product Manager',
      'Operations Lead',
      'Data Scientist - Marketplace Pricing'
    ],
    keySkills: [
      'Geospatial Data Structures',
      'Real-Time Event Processing',
      'Dynamic Pricing Algorithms',
      'System Reliability & Load Balancing',
      'Data-Driven Decision Making'
    ],
    focusAreas: [
      'Designing location-based matching systems',
      'Handling surge pricing and driver availability spikes',
      'Writing efficient concurrency code',
      'STAR behavioral stories focusing on ownership'
    ],
    interviewTips: [
      'Familiarize yourself with spatial indexing structures (H3 grid, Geohashes, R-Trees).',
      'Expect rigorous system design questions around real-time location tracking and dispatch.',
      'Highlight how you handle high availability under sudden traffic surges.'
    ],
    sampleQuestionThemes: [
      'Design Uber’s real-time driver location tracking and rider dispatch system',
      'How would you store and query millions of active driver coordinates updated every 4 seconds?',
      'Tell me about a time you handled a critical outage under severe time pressure'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'airbnb',
    name: 'Airbnb',
    industry: 'Hospitality & Travel Technology',
    description: 'Global marketplace for lodging, homestays, vacation rentals, and travel experiences.',
    hq: 'San Francisco, CA',
    employeeCount: '6,800+',
    logoBgColor: 'bg-rose-500/10 text-rose-600 border-rose-500/30',
    typicalProcess: [
      'Recruiter Screen',
      'Technical Screen (45-60 mins Practical Coding)',
      'Onsite Round 1: Coding & Software Architecture',
      'Onsite Round 2: System Design & Search Marketplace',
      'Onsite Round 3: Core Values Interview 1 (Belong Anywhere)',
      'Onsite Round 4: Core Values Interview 2 (Be a Cereal Entrepreneur)'
    ],
    behavioralCulture: 'Airbnb Core Values: Champion the Mission (Belong Anywhere), Be a Host, Embrace the Adventure, Be a Cereal Entrepreneur.',
    interviewPrepCategories: [
      'Search Marketplace & Booking Architecture',
      'Airbnb Core Values (2 Dedicated Interviews)',
      'Design Polish & UI/UX Standards',
      'Full Stack System Integrity',
      'Data Consistency in Reservations'
    ],
    commonRoles: [
      'Software Engineer (Full Stack / Backend / Frontend)',
      'Product Manager',
      'Data Scientist',
      'Product Designer',
      'Brand Strategist'
    ],
    keySkills: [
      'Marketplace Architecture',
      'Data Consistency & Transactions',
      'Core Values & Cultural Fit',
      'Frontend / Full Stack Craft',
      'Customer Hospitality Empathy'
    ],
    focusAreas: [
      'Dedicated Core Values rounds carry equal weight to technical rounds',
      'Reservation system availability and double-booking prevention',
      'High-quality frontend performance and search indexing',
      'Demonstrating hospitality mindset'
    ],
    interviewTips: [
      'Prepare thoroughly for the two Core Values interviews — cultural alignment is critical at Airbnb.',
      'Show deep empathy for hosts and guests in your product design responses.',
      'Demonstrate entrepreneurship and initiative in your career stories.'
    ],
    sampleQuestionThemes: [
      'Design a booking and calendar availability system that prevents double-booking',
      'Tell me about a time you went above and beyond to make a user feel included (Belong Anywhere)',
      'Architect a search indexing engine for vacation rentals with real-time filter updates'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    industry: 'Enterprise Cloud & CRM',
    description: 'World leader in enterprise customer relationship management (CRM), cloud software, Einstein AI, and Slack.',
    hq: 'San Francisco, CA',
    employeeCount: '70,000+',
    logoBgColor: 'bg-sky-500/10 text-sky-600 border-sky-500/30',
    typicalProcess: [
      'Recruiter Phone Interview',
      'Technical Screening',
      'Onsite Loop: 4-5 Interviews',
      'Coding & Problem Solving',
      'Multi-Tenant Architecture System Design',
      'Culture & Ohana Values Assessment'
    ],
    behavioralCulture: 'Ohana Culture & Core Values: Trust, Customer Success, Innovation, Equality, Sustainability.',
    interviewPrepCategories: [
      'Multi-Tenant Cloud Architecture',
      'Enterprise API Integration & Security',
      'Ohana Core Values & Ethics',
      'Scalable Enterprise Systems',
      'Customer-Centric Engineering'
    ],
    commonRoles: [
      'Software Engineer',
      'Solution Architect',
      'Product Manager',
      'Technical Account Manager',
      'Enterprise Sales Engineer'
    ],
    keySkills: [
      'Multi-Tenant System Isolation',
      'REST & SOAP Enterprise Integrations',
      'Ohana Culture & Inclusivity',
      'Database Sharding & Query Optimization',
      'Customer Success Orientation'
    ],
    focusAreas: [
      'Designing multi-tenant databases with data isolation',
      'High availability enterprise SLAs',
      'Demonstrating commitment to customer trust and security',
      'Collaboration across distributed teams'
    ],
    interviewTips: [
      'Emphasize Trust — Salesforce’s #1 corporate value.',
      'Understand multi-tenant cloud architecture concepts.',
      'Show how you prioritize data privacy and enterprise compliance.'
    ],
    sampleQuestionThemes: [
      'Design a multi-tenant CRM database architecture supporting custom fields per customer',
      'Tell me about a time you protected customer trust during a technical incident',
      'How do you manage platform rate limiting across enterprise subscribers?'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'adobe',
    name: 'Adobe',
    industry: 'Digital Media & Creative Cloud',
    description: 'Global leader in creative software (Photoshop, Illustrator, Premiere), digital document standards (PDF), and marketing clouds.',
    hq: 'San Jose, CA',
    employeeCount: '29,000+',
    logoBgColor: 'bg-red-500/10 text-red-600 border-red-500/30',
    typicalProcess: [
      'HR Screen',
      'Technical Phone Interview',
      'Onsite Round 1: Algorithms & Data Structures',
      'Onsite Round 2: System Architecture / Cloud Services',
      'Onsite Round 3: Domain Specialization (Graphics, C++, Web, AI)',
      'Onsite Round 4: Behavioral & Management Round'
    ],
    behavioralCulture: 'Adobe Core Values: Genuine, Exceptional, Innovative, Involved.',
    interviewPrepCategories: [
      'Computer Graphics & Image Processing Algorithms',
      'C++ Performance & Memory Management',
      'Creative Cloud Microservices',
      'Adobe Core Values & Innovation',
      'User Experience & Design Empathy'
    ],
    commonRoles: [
      'Software Development Engineer (C++ / Java / JS)',
      'Computer Vision / AI Research Scientist',
      'Product Manager',
      'UX / UI Designer',
      'Quality Engineer'
    ],
    keySkills: [
      'C++ & Memory Management',
      'Image & Video Processing Concepts',
      'Cloud Sync Architecture',
      'Creative Software UX Empathy',
      'Innovation & Originality'
    ],
    focusAreas: [
      'High performance desktop & web asset rendering',
      'Cross-platform synchronization for large creative files',
      'Demonstrating creative problem solving',
      'Maintaining high software quality standards'
    ],
    interviewTips: [
      'Brush up on fundamental data structures, C++ pointers, and graphics algorithms if applying to creative engineering roles.',
      'Show appreciation for design polish and seamless user experience.',
      'Highlight past innovative projects and creative problem solving.'
    ],
    sampleQuestionThemes: [
      'How would you architect cloud asset synchronization for 100GB video project files?',
      'Coding: Matrix manipulation and spatial memory caching algorithms',
      'Tell me about an innovative feature you proposed and brought to fruition'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  },
  {
    id: 'ibm',
    name: 'IBM',
    industry: 'Enterprise Tech, Hybrid Cloud & AI (watsonx)',
    description: 'Global technology giant specializing in enterprise hybrid cloud (Red Hat), AI (watsonx), quantum computing, and consulting.',
    hq: 'Armonk, NY',
    employeeCount: '280,000+',
    logoBgColor: 'bg-blue-600/10 text-blue-600 border-blue-600/30',
    typicalProcess: [
      'Recruiter Screen',
      'Cognitive Ability / Coding Assessment',
      'Technical Interview (Domain & Problem Solving)',
      'Onsite / Panel Interview Round',
      'Behavioral & Professional Capability Round'
    ],
    behavioralCulture: 'IBM Practices: Dedication to every client’s success, innovation that matters for our company and the world, trust and personal responsibility in all relationships.',
    interviewPrepCategories: [
      'Enterprise Hybrid Cloud & Kubernetes',
      'AI & Enterprise Data Governance',
      'Client Success & Consultation',
      'Trust, Integrity & Security',
      'Agile Enterprise Transformation'
    ],
    commonRoles: [
      'Software Engineer (Backend / Cloud / AI)',
      'Data Scientist / AI Engineer',
      'Enterprise Consultant',
      'Cloud Solution Architect',
      'Cybersecurity Specialist'
    ],
    keySkills: [
      'Kubernetes & Red Hat OpenShift',
      'Enterprise Security & Compliance',
      'Client Communication & Problem Solving',
      'Enterprise AI Integration',
      'Trust & Ethical Standards'
    ],
    focusAreas: [
      'Hybrid cloud architecture spanning on-premise and multi-cloud',
      'Enterprise client-facing communication',
      'Data privacy and ethical AI deployment',
      'Structured technical problem solving'
    ],
    interviewTips: [
      'Demonstrate professionalism and client success dedication.',
      'Be knowledgeable about hybrid cloud infrastructure and container technologies (Docker, Kubernetes).',
      'Emphasize security, compliance, and ethical technology practices.'
    ],
    sampleQuestionThemes: [
      'How do you design a secure hybrid cloud deployment bridging legacy on-prem DBs with modern cloud microservices?',
      'Tell me about a time you explained a complex technical risk to an executive client',
      'Explain container orchestration and self-healing in Kubernetes'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  }
];

export function searchCompanies(query: string, industryFilter?: string, roleFilter?: string): CompanyInfo[] {
  let results = POPULAR_COMPANIES;

  if (industryFilter && industryFilter !== 'All') {
    results = results.filter(c => c.industry.toLowerCase().includes(industryFilter.toLowerCase()));
  }

  if (roleFilter && roleFilter !== 'All') {
    results = results.filter(c => c.commonRoles.some(r => r.toLowerCase().includes(roleFilter.toLowerCase())));
  }

  if (query && query.trim().length > 0) {
    const q = query.trim().toLowerCase();
    results = results.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.industry.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.commonRoles.some(r => r.toLowerCase().includes(q)) ||
      c.keySkills.some(s => s.toLowerCase().includes(q))
    );
  }

  return results;
}

export function getCompanyProfile(companyName: string, role?: string, industry?: string): CompanyInfo {
  const found = POPULAR_COMPANIES.find(c => c.name.toLowerCase() === companyName.trim().toLowerCase());
  if (found) return found;

  // Custom Company Dynamic Fallback Profile
  const cleanName = companyName.trim() || 'Target Firm';
  const cleanIndustry = industry || 'Technology & Innovation';
  const cleanRole = role || 'Software Engineer';

  return {
    id: `custom-${cleanName.toLowerCase().replace(/\s+/g, '-')}`,
    name: cleanName,
    industry: cleanIndustry,
    description: `Target company profile tailored for ${cleanName} in the ${cleanIndustry} sector for the ${cleanRole} position.`,
    hq: 'Industry Locations',
    employeeCount: 'Standard Company Bar',
    logoBgColor: 'bg-purple-500/10 text-purple-600 border-purple-500/30',
    typicalProcess: [
      'Initial Recruiter / HR Screening Call',
      'Technical / Domain Phone Assessment',
      'Onsite Round 1: Core Technical & Algorithmic Competency',
      'Onsite Round 2: System Architecture & Domain Problem Solving',
      'Onsite Round 3: Behavioral, Cultural Alignment & Leadership'
    ],
    behavioralCulture: `Tailored alignment with ${cleanName}'s organizational expectations, communication standards, teamwork, ownership, and problem-solving velocity.`,
    interviewPrepCategories: [
      `${cleanRole} Core Competencies`,
      `Domain Knowledge (${cleanIndustry})`,
      'System Architecture & Problem Solving',
      'STAR Method Behavioral Alignment',
      'Leadership & Decision Making'
    ],
    commonRoles: [cleanRole, 'Senior Engineer', 'Product Manager', 'Team Lead'],
    keySkills: [
      'Technical Depth & Problem Solving',
      'Communication & Clarity',
      'STAR Storytelling',
      'Domain Adaptability',
      'Ownership & Results Drive'
    ],
    focusAreas: [
      `Mastering key responsibilities for ${cleanRole}`,
      'Structuring behavioral answers with STAR format',
      'Explaining complex technical choices clearly',
      'Demonstrating business impact and ownership'
    ],
    interviewTips: [
      `Research ${cleanName}'s recent product announcements, engineering blogs, and market focus.`,
      'Align your past project experiences directly with the target role responsibilities.',
      'Be prepared to explain trade-offs and decisions made in your previous engineering work.'
    ],
    sampleQuestionThemes: [
      `Key technical challenges facing a ${cleanRole} at ${cleanName}`,
      'Behavioral questions testing ownership, teamwork, and decision making',
      'System design and architectural choices tailored to job requirements'
    ],
    disclaimer: 'InterviewPilot uses publicly available information and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.'
  };
}

export function generateCompanyPrepBrief(config: {
  companyName: string;
  targetRole: string;
  experienceLevel: string;
  interviewType: string;
  difficulty: string;
  industry?: string;
  jobDescription?: string;
  hasResume?: boolean;
}): CompanyPrepBrief {
  const companyProfile = getCompanyProfile(config.companyName, config.targetRole, config.industry);
  
  return {
    companyName: companyProfile.name,
    industry: companyProfile.industry,
    targetRole: config.targetRole || 'Software Engineer',
    experienceLevel: config.experienceLevel || 'Senior',
    interviewType: config.interviewType || 'Mixed',
    difficulty: config.difficulty || 'Hard',
    estimatedDuration: '20-45 minutes',
    keySkills: companyProfile.keySkills,
    focusAreas: companyProfile.focusAreas,
    hiringProcessHighlights: companyProfile.typicalProcess.slice(0, 3),
    cultureHighlights: companyProfile.behavioralCulture,
    extractedJdSkills: config.jobDescription ? ['Custom Job Description Analysis', 'Role Specific Requirements'] : undefined,
    resumeAligned: Boolean(config.hasResume),
    disclaimer: companyProfile.disclaimer
  };
}
