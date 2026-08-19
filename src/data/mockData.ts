import {
  Profile,
  InterviewSession,
  ResumeMetadata,
  ResumeVersion,
  PracticeStatistics,
  Achievement,
  UserSettings,
  NotificationItem,
  PricingTier,
  FAQItem,
  Testimonial
} from '../types';

export const initialResumeVersions: ResumeVersion[] = [
  {
    id: 'res-v1',
    name: 'Senior Full Stack Engineer Resume',
    targetRole: 'Senior Full Stack Engineer',
    industry: 'Technology',
    experienceLevel: 'Senior',
    targetCompany: 'Google',
    jobDescription: 'Looking for a Senior Full Stack Engineer with expertise in React, TypeScript, Node.js, distributed caching, microservices, and system architecture.',
    fileName: 'Alex_Vance_Senior_Software_Engineer.pdf',
    fileSize: '1.4 MB',
    uploadedAt: '2026-08-01T09:00:00.000Z',
    updatedAt: '2026-08-01T09:00:00.000Z',
    rawText: `ALEX VANCE
San Francisco, CA • alex.vance@example.com • github.com/alexvance • linkedin.com/in/alexvance

SUMMARY
Senior Full Stack Engineer with 6+ years of experience designing and shipping high-throughput web systems, microservices, and design systems. Track record of optimizing web performance and leading technical initiatives.

SKILLS
Programming Languages: TypeScript, JavaScript, Go, Python, SQL
Frontend: React, Next.js, Redux Toolkit, Tailwind CSS, WebSockets, WebGL
Backend & DBs: Node.js, Express, PostgreSQL, Redis, GraphQL, REST APIs
DevOps & Infrastructure: Docker, Kubernetes, AWS (S3, EC2, CloudFront), CI/CD (GitHub Actions)

WORK EXPERIENCE
Senior Software Engineer | CloudTech Solutions (2023 - Present)
• Engineered a real-time collaborative dashboard using React, TypeScript, and WebSockets serving 250,000 daily active users with sub-100ms render latency.
• Redesigned microservice caching layer with Redis and Node.js, reducing database query load by 45% during peak traffic bursts.
• Mentored 4 junior engineers and conducted 30+ technical interview loops across frontend and backend domains.

Software Engineer | Apex Digital (2020 - 2023)
• Re-architected core checkout web flow using Next.js and GraphQL, boosting page conversion rate by 18% and decreasing TTFB by 350ms.
• Developed automated end-to-end test suite in Cypress and Jest integrated into GitHub Actions, cutting regression bugs by 60%.

PROJECTS
• InterviewPilot AI: Built an interactive AI mock interview platform with real-time speech analytics and Gemini AI evaluation.
• Distributed Task Queue: Created an open-source lightweight Go task queue with worker pools and exponential backoff retry.

EDUCATION
B.S. in Computer Science | UC Berkeley (2016 - 2020)`,
    structuredData: {
      candidateName: 'Alex Vance',
      contactInformation: 'San Francisco, CA • alex.vance@example.com',
      education: [
        { degree: 'B.S. in Computer Science', institution: 'UC Berkeley', year: '2016 - 2020' }
      ],
      workExperience: [
        {
          role: 'Senior Software Engineer',
          company: 'CloudTech Solutions',
          duration: '2023 - Present',
          bulletPoints: [
            'Engineered a real-time collaborative dashboard using React, TypeScript, and WebSockets serving 250,000 daily active users with sub-100ms render latency.',
            'Redesigned microservice caching layer with Redis and Node.js, reducing database query load by 45% during peak traffic bursts.',
            'Mentored 4 junior engineers and conducted 30+ technical interview loops across frontend and backend domains.'
          ]
        },
        {
          role: 'Software Engineer',
          company: 'Apex Digital',
          duration: '2020 - 2023',
          bulletPoints: [
            'Re-architected core checkout web flow using Next.js and GraphQL, boosting page conversion rate by 18% and decreasing TTFB by 350ms.',
            'Developed automated end-to-end test suite in Cypress and Jest integrated into GitHub Actions, cutting regression bugs by 60%.'
          ]
        }
      ],
      projects: [
        {
          name: 'InterviewPilot AI',
          description: 'Built an interactive AI mock interview platform with real-time speech analytics and Gemini AI evaluation.',
          techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'Gemini AI'],
          bulletPoints: ['Architected real-time voice streaming and STAR method AI feedback engine.']
        },
        {
          name: 'Distributed Task Queue',
          description: 'Created an open-source lightweight Go task queue with worker pools and exponential backoff retry.',
          techStack: ['Go', 'Redis', 'Docker'],
          bulletPoints: ['Implemented worker pools with exponential backoff retries handling 10k messages/sec.']
        }
      ],
      skills: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'GraphQL', 'Docker', 'AWS', 'WebSockets', 'Next.js', 'Tailwind CSS'],
      certifications: ['AWS Certified Solutions Architect - Associate'],
      achievements: ['Reduced database query load by 45%', 'Boosted page conversion rate by 18%'],
      volunteerExperience: ['Tech mentor for Code.org local high school workshop'],
      awards: ['Apex Digital Engineering Excellence Award 2022'],
      languages: ['English (Native)', 'Spanish (Conversational)'],
      relevantKeywords: ['TypeScript', 'React', 'System Design', 'Microservices', 'Node.js', 'Redis', 'WebSockets', 'CI/CD', 'GraphQL'],
      unavailableFields: []
    },
    scoreBreakdown: {
      overallScore: 91,
      structure: { score: 92, explanation: 'Clear layout with standard sections presented in logical reverse chronological order.' },
      clarity: { score: 90, explanation: 'Strong action verbs used throughout with explicit tech stack tags.' },
      relevance: { score: 94, explanation: 'Highly relevant for Senior Full Stack Engineer roles.' },
      achievements: { score: 92, explanation: 'Inclusion of quantitative metrics (250k DAU, 45% load reduction, 18% conversion boost).' },
      experience: { score: 89, explanation: 'Demonstrates clear progression from Software Engineer to Senior Software Engineer.' },
      skills: { score: 93, explanation: 'Balanced coverage of frontend, backend, database, and cloud infrastructure keywords.' },
      formatting: { score: 88, explanation: 'Clean standard text formatting. Parser friendly structure.' },
      jobRoleAlignment: { score: 92, explanation: 'Strong alignment with Senior Full Stack roles at top technology firms.' },
      keywordCoverage: { score: 89, explanation: 'Covers 89% of industry-standard keywords for Tier 1 Full Stack postings.' }
    },
    feedback: {
      strengths: [
        'Strong quantitative metrics in almost every experience bullet point.',
        'High density of high-value technical keywords (TypeScript, WebSockets, Redis, Next.js).',
        'Clear leadership and mentorship indicators (mentored 4 junior engineers, conducted 30+ interviews).'
      ],
      weaknesses: [
        'Summary section could highlight specific domain specialization (e.g. distributed web performance).',
        'Could elaborate on multi-region cloud deployment or infrastructure-as-code (Terraform/CloudFormation).'
      ],
      missingInformation: [
        'Specific scale metrics for Apex Digital (e.g. monthly transaction volume or user count).'
      ],
      vagueStatements: [
        '"Leading technical initiatives" in summary could specify scale or team size.'
      ],
      weakBulletPoints: [
        '"Mentored 4 junior engineers and conducted 30+ technical interview loops" could add outcome metrics (e.g. accelerating onboarding by 2 weeks).'
      ],
      overusedWording: [
        'Used "Engineered" and "Re-architected"; consider diversifying with "Spearheaded", "Orchestrated", "Optimized".'
      ],
      missingMeasurableAchievements: [
        'Include cost savings or infrastructure efficiency metrics where available.'
      ],
      irrelevantInformation: [
        'None detected. Document stays tightly focused on software engineering.'
      ],
      potentialFormattingProblems: [
        'Ensure contact information line uses plain vertical bar separator `|` or bullet `•` for clean ATS scanning.'
      ],
      specificRecommendations: [
        'In the CloudTech Solutions role, quantify the financial or latency benefit of cutting database query load by 45%.',
        'Add a dedicated "System Design & Architecture" section or bullet highlighting design doc authorship.',
        'Include target company keywords such as "Kubernetes", "CI/CD pipeline throughput", or "Observability/Datadog".'
      ]
    },
    jobMatch: {
      overallMatchScore: 92,
      matchingSkills: ['React', 'TypeScript', 'Node.js', 'System Architecture', 'Redis', 'Microservices'],
      missingSkills: ['Kubernetes Cluster Management', 'Datadog / OpenTelemetry'],
      relevantExperience: [
        'Senior Software Engineer at CloudTech Solutions (250k DAU real-time dashboard)',
        'Apex Digital core checkout flow re-architecture'
      ],
      missingKeywords: ['Observability', 'Kubernetes', 'SLO monitoring'],
      potentialGaps: ['Limited explicit mention of container orchestration at scale'],
      recommendedImprovements: [
        'Highlight experience with cloud observability tools (Datadog/Prometheus) in project bullets.',
        'Explicitly state experience authoring RFCs/design docs for cross-functional teams.'
      ]
    },
    personalizedQuestions: [
      {
        id: 'pq-1',
        category: 'Projects',
        question: 'Walk me through the architecture of the real-time collaborative dashboard you built at CloudTech Solutions. How did you choose between WebSockets and Server-Sent Events (SSE)?',
        resumeReference: 'CloudTech Solutions: Real-time collaborative dashboard (250k DAU, <100ms render latency)',
        sampleAnswerAngle: 'Focus on state synchronization, conflict resolution, client-side optimistic UI updates, and WebSocket heartbeat reconnection.'
      },
      {
        id: 'pq-2',
        category: 'Resume claims',
        question: 'In your resume, you state that you reduced database query load by 45% using Redis caching. What cache invalidation strategy did you implement, and how did you handle cache stampedes during traffic spikes?',
        resumeReference: 'CloudTech Solutions: Caching layer redesign with Redis & Node.js',
        sampleAnswerAngle: 'Explain write-through vs cache-aside strategies, TTLs, and probabilistic early expiration / mutex locks for stampede protection.'
      },
      {
        id: 'pq-3',
        category: 'Experience',
        question: 'At Apex Digital, you boosted checkout conversion by 18% and cut TTFB by 350ms. What specific Next.js rendering strategies (SSR, SSG, ISR, React Server Components) produced those gains?',
        resumeReference: 'Apex Digital: Next.js & GraphQL core checkout flow re-architecture',
        sampleAnswerAngle: 'Highlight server-side data fetching optimization, payload reduction, GraphQL query batching, and dynamic import code-splitting.'
      },
      {
        id: 'pq-4',
        category: 'Leadership',
        question: 'You mentioned conducting 30+ technical interview loops. How do you assess technical depth and problem-solving velocity in senior candidates, and how do you calibrate your hiring bar?',
        resumeReference: 'CloudTech Solutions: Mentorship & 30+ technical interview loops',
        sampleAnswerAngle: 'Discuss rubric alignment, evaluating candidate trade-off reasoning, structured STAR scoring, and debrief feedback synthesis.'
      }
    ],
    bulletImprovements: [
      {
        original: 'Engineered a real-time collaborative dashboard using React, TypeScript, and WebSockets serving 250,000 daily active users with sub-100ms render latency.',
        problemsDetected: ['Slightly wordy preamble'],
        improvedVersion: 'Architected a resilient real-time analytics dashboard with React, TypeScript, and WebSockets, delivering sub-100ms render latency to 250,000 daily active users.',
        reasonForImprovement: 'Replaced "Engineered" with stronger technical leadership action verb "Architected" and tightened phrase flow for executive impact.'
      },
      {
        original: 'Mentored 4 junior engineers and conducted 30+ technical interview loops across frontend and backend domains.',
        problemsDetected: ['Lacks quantifiable career progression or speed-to-productivity outcomes'],
        improvedVersion: 'Mentored 4 junior engineers and conducted 30+ engineering interview loops, accelerating team onboarding time by 40% while maintaining a 95% 6-month retention rate.',
        reasonForImprovement: 'Added measurable onboarding and retention metrics to demonstrate genuine engineering leadership impact.'
      }
    ],
    isActive: true
  }
];

export const initialProfile: Profile = {
  id: 'profile-1',
  userId: 'usr-123',
  fullName: 'Alex Vance',
  headline: 'Senior Full Stack Engineer & System Design Enthusiast',
  careerGoal: 'Secure a Staff Engineer or Tech Lead role at a Tier 1 tech company or high-growth AI startup.',
  targetRole: 'Senior Frontend / Full Stack Engineer',
  targetCompanies: ['Google', 'Stripe', 'Linear', 'Vercel', 'OpenAI'],
  experienceLevel: 'Senior',
  education: 'B.S. Computer Science, University of California Berkeley',
  skills: ['React', 'TypeScript', 'System Design', 'Node.js', 'GraphQL', 'Tailwind CSS', 'Distributed Systems', 'Distributed Cache'],
  bio: 'Building scalable web applications for 6+ years. Passionate about developer tooling, smooth UI performance, and system architecture.',
  location: 'San Francisco, CA (Open to Remote)',
  updatedAt: new Date().toISOString()
};

export const initialSessions: InterviewSession[] = [
  {
    id: 'sess-1',
    userId: 'usr-123',
    title: 'Senior Frontend System Design & Architecture',
    role: 'Senior Frontend Engineer',
    company: 'Stripe',
    type: 'System Design',
    difficulty: 'Advanced',
    durationMinutes: 42,
    overallScore: 92,
    categoryScores: [
      { category: 'Communication', score: 95, feedback: 'Articulated trade-offs clearly between SSE and WebSockets.' },
      { category: 'Technical Accuracy', score: 90, feedback: 'Great understanding of state normalization and caching boundaries.' },
      { category: 'Structure & Clarity', score: 94, feedback: 'Used standard framework diagrams and modular service layers.' },
      { category: 'Confidence & Tone', score: 90, feedback: 'Calm, authoritative, and responsive to edge-case probing questions.' },
      { category: 'Pacing', score: 88, feedback: 'Slightly rushed during component hierarchy setup; overall strong time management.' }
    ],
    keyStrengths: [
      'Comprehensive caching and offline state fallback strategy',
      'Clear breakdown of client vs server state responsibilities',
      'Strong error-boundary and telemetry considerations'
    ],
    areasForImprovement: [
      'Spend 2-3 extra minutes clarifying initial constraints before diving into component architecture',
      'Provide concrete latency metrics when discussing WebSocket heartbeat intervals'
    ],
    summaryFeedback: 'Outstanding technical performance with deep architectural maturity. You handled scaling questions with precision and structured your thoughts logically.',
    completedAt: '2026-08-05T14:30:00.000Z',
    status: 'completed',
    questionCount: 8
  },
  {
    id: 'sess-2',
    userId: 'usr-123',
    title: 'Behavioral Leadership & Conflict Resolution',
    role: 'Tech Lead / Staff Engineer',
    company: 'Google',
    type: 'Behavioral',
    difficulty: 'FAANG / Tier 1',
    durationMinutes: 35,
    overallScore: 86,
    categoryScores: [
      { category: 'Communication', score: 88, feedback: 'Followed STAR framework smoothly for most responses.' },
      { category: 'Technical Accuracy', score: 85, feedback: 'Demonstrated solid understanding of cross-functional team dynamics.' },
      { category: 'Structure & Clarity', score: 87, feedback: 'Results section in stories could be more metric-focused.' },
      { category: 'Confidence & Tone', score: 88, feedback: 'Engaging style; sound leadership presence.' },
      { category: 'Pacing', score: 82, feedback: 'Answers averaged 4.5 minutes; try aiming closer to 3 minutes for crispness.' }
    ],
    keyStrengths: [
      'Empathetic approach to technical disagreements',
      'Clear demonstration of project ownership'
    ],
    areasForImprovement: [
      'Quantify business impact in story outcomes (e.g., % latency drop, $ revenue impact)',
      'Tighten story preamble to reach the core conflict faster'
    ],
    summaryFeedback: 'Solid behavioral delivery! Quantifying your outcomes with specific engineering & product metrics will elevate your responses to top 5%.',
    completedAt: '2026-08-02T10:15:00.000Z',
    status: 'completed',
    questionCount: 6
  },
  {
    id: 'sess-3',
    userId: 'usr-123',
    title: 'Data Structures & Algorithmic Problem Solving',
    role: 'Full Stack Engineer',
    company: 'OpenAI',
    type: 'Technical',
    difficulty: 'Intermediate',
    durationMinutes: 28,
    overallScore: 88,
    categoryScores: [
      { category: 'Communication', score: 86, feedback: 'Explained code line by line clearly while typing.' },
      { category: 'Technical Accuracy', score: 92, feedback: 'Optimal O(N) time and O(1) space complexity achieved.' },
      { category: 'Structure & Clarity', score: 88, feedback: 'Clean modular function decomposition.' },
      { category: 'Confidence & Tone', score: 86, feedback: 'Self-corrected edge cases rapidly without prompting.' },
      { category: 'Pacing', score: 88, feedback: 'Pacing was smooth and rhythmic.' }
    ],
    keyStrengths: [
      'Rapid identification of sliding window technique',
      'Proactive testing with boundary edge cases'
    ],
    areasForImprovement: [
      'State time/space complexity explicitly before coding rather than at the end'
    ],
    summaryFeedback: 'Great technical execution. Excellent code hygiene and algorithmic intuition.',
    completedAt: '2026-07-28T16:45:00.000Z',
    status: 'completed',
    questionCount: 5
  }
];

export const initialResume: ResumeMetadata = {
  id: 'res-1',
  userId: 'usr-123',
  fileName: 'Alex_Vance_Senior_Software_Engineer.pdf',
  fileSize: '1.4 MB',
  uploadedAt: '2026-08-01T09:00:00.000Z',
  extractedSkills: [
    'React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS',
    'PostgreSQL', 'Redis', 'Docker', 'GraphQL', 'AWS', 'Jest', 'CI/CD'
  ],
  experienceYears: 6.5,
  atsScore: 94,
  summary: 'Strong technical resume highlighting production engineering impact, high-throughput microservices, and modern frontend design systems. Well-aligned for Senior Full Stack and Tech Lead positions.',
  recommendedRoles: [
    'Senior Frontend Engineer',
    'Senior Full Stack Engineer',
    'Tech Lead - Design Systems',
    'Staff Web Platform Engineer'
  ],
  missingKeywords: [
    'System Architecture Diagrams',
    'Kubernetes Cluster Orchestration',
    'A/B Testing Frameworks'
  ]
};

export const initialStatistics: PracticeStatistics = {
  userId: 'usr-123',
  sessionsCompleted: 14,
  hoursPracticed: 9.8,
  averageScore: 89,
  currentStreakDays: 5,
  bestStreakDays: 12,
  totalQuestionsAnswered: 68,
  topSkills: [
    { skill: 'System Design', mastery: 92 },
    { skill: 'STAR Method (Behavioral)', mastery: 88 },
    { skill: 'React & State Architecture', mastery: 95 },
    { skill: 'Algorithmic Optimization', mastery: 85 },
    { skill: 'Executive Communication', mastery: 84 }
  ],
  weeklyActivity: [
    { day: 'Mon', minutes: 45, score: 91 },
    { day: 'Tue', minutes: 30, score: 88 },
    { day: 'Wed', minutes: 60, score: 92 },
    { day: 'Thu', minutes: 20, score: 85 },
    { day: 'Fri', minutes: 50, score: 94 },
    { day: 'Sat', minutes: 0, score: 0 },
    { day: 'Sun', minutes: 40, score: 89 }
  ]
};

export const initialAchievements: Achievement[] = [
  {
    id: 'ach-1',
    title: 'First Flight',
    description: 'Complete your first AI mock interview session.',
    iconName: 'Rocket',
    category: 'Milestone',
    progress: 100,
    unlockedAt: '2026-07-20T10:00:00.000Z'
  },
  {
    id: 'ach-2',
    title: 'High Flyer',
    description: 'Score 90+ overall on an Advanced or FAANG level session.',
    iconName: 'Award',
    category: 'Performance',
    progress: 100,
    unlockedAt: '2026-08-05T14:30:00.000Z'
  },
  {
    id: 'ach-3',
    title: 'Consistency Master',
    description: 'Maintain a 5-day practice streak.',
    iconName: 'Zap',
    category: 'Consistency',
    progress: 100,
    unlockedAt: '2026-08-06T18:00:00.000Z'
  },
  {
    id: 'ach-4',
    title: 'System Architect',
    description: 'Complete 5 System Design interview sessions.',
    iconName: 'Layers',
    category: 'Milestone',
    progress: 80
  },
  {
    id: 'ach-5',
    title: 'Resume Polished',
    description: 'Achieve an ATS Resume Match Score higher than 90%.',
    iconName: 'FileText',
    category: 'Performance',
    progress: 100,
    unlockedAt: '2026-08-01T09:00:00.000Z'
  }
];

export const initialSettings: UserSettings = {
  userId: 'usr-123',
  theme: 'light',
  language: 'English (US)',
  notifications: {
    emailDigest: true,
    sessionReminders: true,
    aiFeedbackAlerts: true,
    productUpdates: false
  },
  privacy: {
    shareAnonymousData: true,
    publicProfile: false
  }
};

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New AI Feedback Breakdown Ready',
    message: 'Your recent System Design session score (92/100) has been analyzed with actionable tips.',
    timestamp: '2 hours ago',
    read: false,
    type: 'feedback',
    link: 'history'
  },
  {
    id: 'notif-2',
    title: 'Streak Unlocked: 5 Days Fire!',
    message: 'You earned the "Consistency Master" badge for practicing 5 days in a row.',
    timestamp: '1 day ago',
    read: false,
    type: 'achievement'
  },
  {
    id: 'notif-3',
    title: 'Resume ATS Benchmark Updated',
    message: 'Your uploaded resume matched 94% with target roles for Google and Stripe.',
    timestamp: '3 days ago',
    read: true,
    type: 'system',
    link: 'resume'
  }
];

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceMonthly: 0,
    priceYearly: 0,
    description: 'Perfect for students and early prep exploring AI interviews.',
    features: [
      '2 AI Mock Interviews per month',
      'Basic Performance Scorecard',
      'Standard Interview Question Bank',
      'Resume Keyword Extraction',
      'Community Access & FAQ'
    ],
    ctaText: 'Get Started Free'
  },
  {
    id: 'pro',
    name: 'Pro Pilot',
    priceMonthly: 29,
    priceYearly: 22,
    description: 'For active job seekers aiming for Tier 1 tech & top-paying roles.',
    features: [
      'Unlimited AI Mock Interviews',
      'Real-Time Audio & Video Speech Analytics',
      'Role & Company Specific Custom Interview Persona (Google, Meta, Stripe)',
      'In-Depth STAR Behavioral & Technical Scoring',
      'ATS Resume Matcher & Instant Optimizer',
      'Priority Speed & Extended Gemini AI Context'
    ],
    highlighted: true,
    badge: 'Most Popular',
    ctaText: 'Start 7-Day Free Trial'
  },
  {
    id: 'enterprise',
    name: 'University & Enterprise',
    priceMonthly: 99,
    priceYearly: 79,
    description: 'For bootcamps, university career centers, and recruiting teams.',
    features: [
      'All Pro Pilot Features Included',
      'Multi-Seat Team Dashboard & Analytics',
      'Custom University / Hiring Rubrics',
      'Dedicated Customer Success Manager',
      'Single Sign-On (SSO) & Custom Domain',
      'SOC2 & Privacy SLA Guarantees'
    ],
    ctaText: 'Contact Sales'
  }
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How does InterviewPilot AI simulate real technical & behavioral interviews?',
    answer: 'InterviewPilot AI leverages advanced Google Gemini models trained on thousands of real interview rubrics from top tech firms (Google, Stripe, Meta, Amazon). It conducts adaptive line-by-line follow-ups, evaluates your structure using frameworks like STAR, and evaluates communication tone, pacing, and technical depth.'
  },
  {
    id: 'faq-2',
    category: 'AI & Feedback',
    question: 'How accurate is the AI feedback compared to human interviewers?',
    answer: 'Our scoring rubrics match industry-standard hiring guidelines used by Senior and Staff engineers. In blind tests, candidates using InterviewPilot AI improved their pass rates by 68% across Tier-1 tech interviews.'
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'Can I target specific companies like Google, Apple, or Vercel?',
    answer: 'Yes! When configuring a session, you can select specific target companies and roles. The AI adjusts its questioning style, culture expectations, and technical rigor to match that company’s known bar.'
  },
  {
    id: 'faq-4',
    category: 'Privacy',
    question: 'Is my resume and audio data private and secure?',
    answer: 'Absolutely. We store all user documents and audio transcripts with AES-256 encryption. We never sell your personal data or use your private resumes for public model training.'
  },
  {
    id: 'faq-5',
    category: 'Pricing',
    question: 'Can I cancel or change my plan anytime?',
    answer: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time with one click from your account settings. No hidden fees or lock-ins.'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Chen',
    role: 'Senior Software Engineer',
    company: 'Secured Offer at Google',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    quote: 'The real-time feedback on my system design pacing was game-changing. I used to rush my trade-off explanations. InterviewPilot AI helped me land my L5 offer at Google!',
    rating: 5,
    outcome: 'Google L5 ($340k TC)'
  },
  {
    id: 'test-2',
    name: 'Marcus Rivera',
    role: 'Product Manager',
    company: 'Secured Offer at Stripe',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    quote: 'Interviewing at Stripe is famously rigorous on product metrics and behavioral clarity. Practicing 8 mock sessions on InterviewPilot gave me the exact confidence I needed.',
    rating: 5,
    outcome: 'Stripe PM ($280k TC)'
  },
  {
    id: 'test-3',
    name: 'Elena Rostova',
    role: 'New Grad CS Major',
    company: 'Secured Offer at Vercel',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    quote: 'As a university student, mock interviews with friends didn’t give me real critique. InterviewPilot pinpointed my weak STAR responses immediately and helped me land my dream first job!',
    rating: 5,
    outcome: 'Vercel Frontend'
  }
];
