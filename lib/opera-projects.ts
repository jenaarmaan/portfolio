export interface ProjectArchitectureItem {
  label: string
  value: string
}

export interface ProjectDifferentiator {
  title: string
  description: string
}

export interface OperaProject {
  number: string
  slug: string
  title: string
  shortTitle: string
  tagline: string
  subtitleBadge: string
  category: string
  shortCategory: string
  status: "Completed" | "In Development" | "Prototype"
  featured?: boolean
  overview: string[]
  problem: string
  solution: string[]
  features: string[]
  architectureFlow?: string
  architectureDetails?: ProjectArchitectureItem[]
  differentiatorsTitle?: string
  differentiators?: ProjectDifferentiator[]
  contribution?: string
  impact: string[]
  importantNote?: string
  researchFoundation?: string
  tags: string[]
}

export const operaProjects: OperaProject[] = [
  {
    number: "01",
    slug: "uemp",
    title: "AI-Powered Unified Platform for Sustainable E-Waste Management (UEMP)",
    shortTitle: "UEMP",
    tagline: "Giving Every Electronic Product a Responsible Digital Lifecycle.",
    subtitleBadge: "Patent Published · Award-Winning Project",
    category: "AI / Sustainability / Smart Waste Management",
    shortCategory: "AI / Sustainability",
    status: "Completed",
    featured: true,
    overview: [
      "UEMP is an AI-powered digital ecosystem designed to modernize electronic waste management by tracking electronic products throughout their complete lifecycle, from manufacturing and ownership to collection, recycling and responsible disposal.",
      "The platform connects manufacturers, consumers, recyclers and government authorities through a unified digital infrastructure, encouraging transparency, accountability and circular economy practices.",
    ],
    problem:
      "Electronic waste management is fragmented. Manufacturers have limited visibility into products after they are sold, consumers lack convenient recycling channels, and regulatory authorities face challenges monitoring disposal and recycling compliance.",
    solution: [
      "Developed a centralized platform that assigns electronic products unique digital identities through QR-based registration. AI-powered classification, product lifecycle tracking and analytics help monitor electronic devices and simplify responsible recycling.",
    ],
    features: [
      "QR-based electronic product registration",
      "Unique digital identity for electronic devices",
      "AI-powered e-waste classification",
      "End-to-end product lifecycle tracking",
      "Manufacturer and consumer dashboards",
      "Recycler management portal",
      "Government administration dashboard",
      "Recycling certification and verification",
      "Environmental impact analytics",
      "Secure user authentication",
    ],
    architectureDetails: [
      { label: "Frontend", value: "Next.js, React, Tailwind CSS" },
      { label: "Backend", value: "Node.js, Express.js" },
      { label: "Database", value: "Firebase Firestore" },
      { label: "Authentication", value: "Firebase Authentication" },
      { label: "AI / ML", value: "Google Gemini AI, TensorFlow, EfficientNet-B0" },
      { label: "Cloud", value: "Firebase, Google Cloud Platform" },
    ],
    impact: [
      "Published patent application associated with the innovation (Indian Patent Act, 1970).",
      "Selected among the Top 105 teams pan-India in Google GDG Build with AI Hackathon 2025.",
      "Promotes responsible electronic waste collection and recycling.",
      "Supports circular economy principles through lifecycle visibility.",
    ],
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Firebase",
      "Firestore",
      "Gemini AI",
      "TensorFlow",
      "EfficientNet-B0",
      "GCP",
    ],
  },
  {
    number: "02",
    slug: "govind",
    title: "GOVIND — Voice-Based AI Personal Assistant",
    shortTitle: "GOVIND",
    tagline: "Your Voice. Your Intent. Your Digital World.",
    subtitleBadge: "Agentic AI · Voice Automation",
    category: "Agentic AI / Generative AI / Voice Automation",
    shortCategory: "Agentic AI / Voice Automation",
    status: "Completed",
    featured: true,
    overview: [
      "GOVIND (Guardian Of Voice, Intent, Network, and Data) is a voice-first personal assistant designed to simplify everyday digital interactions through natural speech. It enables users to interact with connected services such as Gmail and Telegram using conversational voice commands.",
      "Rather than functioning as a conventional chatbot, GOVIND combines speech recognition, intent processing, service integrations and privacy-aware execution to perform useful digital tasks.",
    ],
    problem:
      "Managing multiple digital communication platforms requires repeatedly switching between applications, typing commands and manually performing routine operations. Traditional assistants also raise privacy concerns when sensitive information is processed without adequate protection.",
    solution: [
      "Built a voice-based assistant that integrates browser-based speech recognition and synthesis with AI-powered intent understanding, Gmail workflows and Telegram communication.",
      "A dedicated privacy layer helps identify and filter sensitive personal information before external AI processing.",
    ],
    features: [
      "Voice-based interaction using Web Speech API",
      "Speech-to-text and text-to-speech",
      "Gmail integration for email-related workflows",
      "Telegram integration",
      "AI-powered conversational intent understanding",
      "Gemini-powered response generation with fallback models",
      "Voice PIN authentication",
      "Face-based verification using MediaPipe Face Mesh",
      "Local PII detection and privacy filtering",
      "Session-state management",
      "Authenticated backend API communication",
      "Firebase-based authentication and data management",
    ],
    architectureDetails: [
      { label: "Frontend", value: "React, Vite, TypeScript" },
      { label: "Speech", value: "Web Speech API" },
      { label: "AI", value: "Gemini 2.0 Flash, Gemini 1.5 fallback" },
      { label: "Computer Vision", value: "MediaPipe Face Mesh, TensorFlow.js" },
      { label: "Backend", value: "Vercel API" },
      { label: "Authentication", value: "Firebase Authentication" },
      { label: "Database", value: "Cloud Firestore" },
      { label: "Integrations", value: "Gmail API, Telegram Bot API" },
    ],
    contribution:
      "Lead System Architect, responsible for the Gmail integration pipeline, AI privacy layer, sensitive-data boundary and core system coordination.",
    impact: [
      "Demonstrates how voice interaction, AI reasoning, external service integrations and privacy controls can work together in a practical personal assistant.",
    ],
    tags: [
      "React",
      "Vite",
      "TypeScript",
      "Web Speech API",
      "Gemini 2.0 Flash",
      "MediaPipe",
      "TensorFlow.js",
      "Firebase",
      "Gmail API",
      "Telegram Bot API",
    ],
  },
  {
    number: "03",
    slug: "arogya-ai",
    title: "Arogya AI — AI-Powered Medical Imaging Diagnosis System",
    shortTitle: "Arogya AI",
    tagline: "Applying Deep Learning to Make Medical Imaging More Accessible.",
    subtitleBadge: "Healthcare AI · Deep Learning",
    category: "Artificial Intelligence / Healthcare / Computer Vision",
    shortCategory: "Healthcare AI / Deep Learning",
    status: "Prototype",
    overview: [
      "Arogya AI is a deep-learning-based medical imaging platform designed to assist healthcare professionals in identifying potential abnormalities in chest X-ray images.",
      "The system uses convolutional neural networks and transfer learning to analyze medical images and generate disease predictions with confidence scores.",
    ],
    problem:
      "Many healthcare facilities, particularly in resource-limited regions, face challenges accessing experienced radiologists. This can contribute to delays in preliminary diagnosis and treatment.",
    solution: [
      "Developed a machine-learning-based diagnostic assistance system that processes chest X-ray images, applies image preprocessing and uses trained deep-learning models to generate predictions.",
    ],
    features: [
      "Chest X-ray image analysis",
      "Tuberculosis detection",
      "Medical image preprocessing",
      "CNN-based image classification",
      "Transfer learning",
      "Disease prediction with confidence scores",
      "Prediction dashboard",
      "TensorFlow Lite deployment support",
    ],
    architectureFlow:
      "Image Dataset → Image Preprocessing → Deep Learning Model → Prediction API → User Dashboard",
    impact: [
      "Explores the use of AI-assisted medical imaging to support faster preliminary analysis and improve accessibility to diagnostic assistance.",
    ],
    importantNote:
      "Positioned as a diagnostic assistance prototype, not an independently validated clinical medical diagnostic system.",
    tags: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "CNN",
      "ResNet-50",
      "EfficientNet",
      "OpenCV",
      "Flask",
    ],
  },
  {
    number: "04",
    slug: "salary-insights",
    title: "Salary Insights — Interactive Compensation Analytics Platform",
    shortTitle: "Salary Insights",
    tagline: "Turning Salary Data into Smarter Career Decisions.",
    subtitleBadge: "Machine Learning · Data Analytics",
    category: "Machine Learning / Data Analytics / Business Intelligence",
    shortCategory: "ML / Data Analytics",
    status: "Completed",
    overview: [
      "Salary Insights is an interactive compensation analytics platform designed to help job seekers and professionals understand salary patterns across different industries, job roles, geographical locations and experience levels.",
      "The project transforms salary datasets into meaningful visual insights, enabling users to explore compensation distributions and compare market trends.",
    ],
    problem:
      "Job seekers often lack accessible, structured compensation information when evaluating career opportunities, negotiating salaries or comparing roles across locations.",
    solution: [
      "Developed an interactive analytics dashboard that processes salary data and presents meaningful compensation insights through visualizations and comparative analysis.",
    ],
    features: [
      "Salary distribution analysis",
      "Industry-wise salary comparisons",
      "Location-based compensation analysis",
      "Experience-level comparisons",
      "Job-role salary insights",
      "Interactive charts and graphs",
      "Compensation trend visualization",
      "Responsive analytics dashboard",
    ],
    impact: [
      "Helps users interpret compensation data more effectively and make informed career-related comparisons.",
    ],
    tags: [
      "Python",
      "Machine Learning",
      "Data Analysis",
      "Next.js",
      "TypeScript",
      "Recharts",
      "Tailwind CSS",
    ],
  },
  {
    number: "05",
    slug: "niyojan",
    title: "NIYOJAN — Fair Recruitment Platform",
    shortTitle: "NIYOJAN",
    tagline: "Hiring Beyond Bias. Building Opportunities Through Fairness.",
    subtitleBadge: "AI/ML · Recruitment Technology · Fairness",
    category: "AI / HR Technology / Algorithmic Fairness",
    shortCategory: "AI / Recruitment / Fairness",
    status: "In Development",
    overview: [
      "NIYOJAN is an intelligent recruitment platform designed to improve the hiring process through structured candidate evaluation, recruitment workflow management and fairness-aware decision support.",
      "The platform brings candidates and recruiters together through a unified ecosystem consisting of a candidate-facing mobile application and an HR-facing recruitment dashboard.",
    ],
    problem:
      "Traditional recruitment processes often involve manual resume screening, inconsistent candidate evaluation and disconnected communication between applicants and recruiters. Automated recruitment systems can also introduce or amplify biases when candidate evaluation relies on poorly designed algorithms.",
    solution: [
      "Designed a recruitment ecosystem that streamlines candidate applications and recruiter workflows while emphasizing transparent, consistent and fairness-aware candidate evaluation.",
      "The platform's central design principle is that recruitment decisions should be supported by relevant qualifications and skills rather than unrelated personal attributes.",
    ],
    features: [
      "Candidate mobile application",
      "HR and recruiter dashboard",
      "Candidate profile management",
      "Resume and application management",
      "Job listing and application workflows",
      "Structured candidate evaluation",
      "Fairness-aware recruitment algorithms",
      "Recruitment progress tracking",
      "Candidate and recruiter communication",
      "Analytics and recruitment insights",
    ],
    differentiatorsTitle: "Technical Focus",
    differentiators: [
      {
        title: "Candidate-Facing Application Architecture",
        description:
          "Streamlined mobile experience for profile management, job discovery, and real-time application status tracking.",
      },
      {
        title: "HR Dashboard & Recruitment Management",
        description:
          "Centralized recruiter workspace for structured shortlisting, evaluation workflows, and hiring analytics.",
      },
      {
        title: "Algorithmic Fairness & Accountable Decision Support",
        description:
          "ML-assisted evaluation built around explainability and skill-first scoring rather than unrelated personal attributes.",
      },
    ],
    impact: [
      "Aims to make recruitment more structured, transparent and accessible while addressing fairness concerns in automated candidate assessment.",
    ],
    tags: [
      "AI/ML",
      "Algorithmic Fairness",
      "Mobile App",
      "HR Dashboard",
      "Explainable AI",
      "Recruitment Tech",
    ],
  },
  {
    number: "06",
    slug: "pii-detection-redaction",
    title: "PII Detection & Redaction Tool — Privacy-Preserving PDF Redaction",
    shortTitle: "PII Detection & Redaction",
    tagline: "Privacy by Design. Sensitive Data Stays Protected.",
    subtitleBadge: "NLP · Data Privacy · Security",
    category: "Natural Language Processing / Cybersecurity / Privacy Engineering",
    shortCategory: "NLP / Privacy",
    status: "Completed",
    featured: true,
    overview: [
      "A privacy-focused desktop application that automatically identifies and redacts personally identifiable information (PII) from PDF documents.",
      "The application combines rule-based detection, Named Entity Recognition (NER) and document-processing techniques to help prevent sensitive information from being unintentionally exposed.",
    ],
    problem:
      "Manually identifying and redacting sensitive information from documents is time-consuming and prone to human error. Uploading confidential documents to external services can also create additional privacy risks.",
    solution: [
      "Developed an NLP-powered PDF redaction application that processes documents locally, identifies sensitive entities and generates redacted PDF outputs without requiring external document uploads.",
    ],
    features: [
      "Aadhaar number detection",
      "PAN number detection",
      "Email address detection",
      "Phone number detection",
      "Personal name recognition",
      "Address identification",
      "Automatic PDF redaction",
      "Batch document processing",
      "Offline document processing",
      "Redacted PDF generation",
    ],
    architectureFlow:
      "Python GUI → PDF Parser → Microsoft Presidio Analyzer → spaCy NLP → Redaction Engine → Redacted PDF",
    impact: [
      "Helps organizations reduce accidental exposure of confidential information and supports privacy-conscious document handling.",
    ],
    tags: [
      "Python",
      "spaCy",
      "Microsoft Presidio",
      "PyMuPDF",
      "Regular Expressions",
      "NLP",
    ],
  },
  {
    number: "07",
    slug: "journey",
    title: "Journey — Interactive Career Timeline Platform",
    shortTitle: "Journey",
    tagline: "Every Milestone Has a Story. Visualize Your Journey.",
    subtitleBadge: "Web Development · Interactive UI",
    category: "Web Development / Interactive Applications",
    shortCategory: "Interactive Web Applications",
    status: "Completed",
    overview: [
      "Journey is an interactive career timeline platform designed to help students and professionals organize and visualize their personal and professional development.",
      "It presents education, internships, certifications, achievements and career milestones in a structured and visually engaging timeline.",
    ],
    problem:
      "Career-related information is often scattered across resumes, certificates, documents and different online platforms. This makes it difficult to communicate an individual's professional journey in a coherent manner.",
    solution: [
      "Developed an interactive timeline application that organizes career milestones into a unified visual experience, allowing users to explore their progress chronologically.",
    ],
    features: [
      "Interactive career timeline",
      "Education history",
      "Internship and work experience tracking",
      "Achievement management",
      "Certification records",
      "Animated milestone transitions",
      "Search and organization",
      "Responsive interface",
    ],
    impact: [
      "Provides an engaging alternative to conventional resume layouts by visually communicating career progression and accomplishments.",
    ],
    tags: ["Next.js", "TypeScript", "Framer Motion"],
  },
  {
    number: "08",
    slug: "dev-voting",
    title: "DEV — Decentralized Electronic Voting System",
    shortTitle: "DEV",
    tagline: "Decentralizing Trust. Securing Every Vote.",
    subtitleBadge: "Blockchain · Web3 · Decentralized Systems",
    category: "Blockchain / Web3 / Digital Governance",
    shortCategory: "Blockchain / Web3",
    status: "Prototype",
    featured: true,
    overview: [
      "DEV is a decentralized electronic voting platform designed to improve transparency, security and trust in digital election processes through blockchain technology and Ethereum smart contracts.",
      "The system uses wallet-based authentication and immutable blockchain transactions to record votes while supporting transparent election verification.",
    ],
    problem:
      "Conventional electronic voting platforms often depend on centralized infrastructure, introducing potential single points of failure and challenges around election transparency, manipulation and public trust.",
    solution: [
      "Designed a blockchain-based voting platform in which smart contracts manage election operations and securely record votes on the blockchain.",
      "The system supports wallet-based voter authentication, election management and public verification of recorded results.",
    ],
    features: [
      "Decentralized election management",
      "Ethereum smart contract integration",
      "Wallet-based authentication through MetaMask",
      "Candidate management",
      "Election creation and scheduling",
      "Vote recording on blockchain",
      "Prevention of duplicate voting",
      "Immutable audit records",
      "Automated vote counting",
      "Public result verification",
      "Cryptographic security",
    ],
    architectureFlow:
      "React Frontend → Web3.js → MetaMask → Ethereum Smart Contracts → Blockchain Ledger",
    impact: [
      "Demonstrates the application of blockchain technology to transparent digital governance and decentralized election infrastructure.",
    ],
    tags: [
      "Solidity",
      "Ethereum",
      "Web3.js",
      "React",
      "Hardhat",
      "Ganache",
      "MetaMask",
      "Cryptography",
    ],
  },
  {
    number: "09",
    slug: "anvay",
    title: "ANVAY — Supplier–Company Invoice Coordination Platform",
    shortTitle: "ANVAY",
    tagline: "One Connection. Endless Possibilities.",
    subtitleBadge: "Active Product Development · MCP-Enabled",
    category: "SaaS / FinTech / Enterprise Automation / MCP",
    shortCategory: "SaaS / FinTech / MCP",
    status: "In Development",
    featured: true,
    overview: [
      "ANVAY is an email-native supplier–company invoice coordination platform designed to simplify communication, invoice tracking, payment commitments and follow-up management between businesses and their suppliers.",
      "Unlike conventional accounting dashboards that primarily store invoice information, ANVAY focuses on the communication and coordination surrounding invoices.",
      "The platform connects suppliers and companies through a shared digital workspace, with Gmail serving as the communication channel and a persistent backend maintaining invoice relationships, events and transaction history.",
    ],
    problem:
      "Supplier–company invoice coordination often happens through long email conversations. Payment acknowledgements, partial payments, disputes, promised payment dates and follow-ups become difficult to track. Important commitments can get buried in email threads, resulting in delayed payments, repeated communication and poor visibility into outstanding invoices.",
    solution: [
      "Designed an email-native coordination platform that associates Gmail conversations and attachments with structured invoice records.",
      "ANVAY maintains persistent invoice states and business relationships while supporting deterministic event processing, payment commitment tracking and automated follow-up workflows.",
    ],
    features: [
      "Supplier and company account management",
      "Organisation and membership management",
      "Business relationship mapping",
      "Gmail OAuth integration",
      "Send, receive and reply to emails",
      "Gmail conversation and invoice association",
      "Invoice attachment tracking",
      "Invoice acknowledgement workflows",
      "Manual invoice status management",
      "Partial payment tracking",
      "Payment commitment tracking",
      "Dispute management",
      "Automated follow-up scheduling",
      "Duplicate invoice detection",
      "Invoice event timeline",
      "Persistent business activity history",
    ],
    differentiatorsTitle: "Core Differentiating Systems",
    differentiators: [
      {
        title: "1. HICEE – Hybrid Interpreted and Controlled Event Engine",
        description:
          "Supports externally interpreted events submitted through MCP while applying deterministic validation and business rules before changing invoice states.",
      },
      {
        title: "2. MISRE – Multi-Input Similarity and Record Evaluation",
        description:
          "Designed to identify potential duplicate invoices using document hashes, invoice identity, amount, date, supplier and relationship similarity.",
      },
      {
        title: "3. RAFO – Reliable Automated Follow-up Orchestrator",
        description:
          "Manages follow-up scheduling with cooldowns, idempotency, dispute pauses and commitment-aware suppression.",
      },
    ],
    architectureDetails: [
      { label: "Frontend", value: "TypeScript-based web application" },
      { label: "Backend", value: "Node.js and TypeScript" },
      { label: "Database", value: "PostgreSQL with Prisma ORM" },
      { label: "Email Integration", value: "Gmail API and OAuth 2.0" },
      { label: "Automation Interface", value: "Remote MCP server" },
      { label: "Background Worker", value: "Persistent follow-up worker (Vercel / Render)" },
    ],
    importantNote:
      "Product Philosophy: ANVAY does not embed an AI model inside the application. External AI clients, such as Claude, can interact with its business capabilities through MCP while the application remains a persistent, independently operating service.",
    impact: [
      "Designed to turn unstructured business email communication into structured, traceable invoice coordination and payment workflows.",
    ],
    tags: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Gmail API",
      "OAuth 2.0",
      "MCP",
      "Vercel",
      "Render",
    ],
  },
  {
    number: "10",
    slug: "veda",
    title: "VEDA — Enterprise Data Intelligence & Analytics Platform",
    shortTitle: "VEDA",
    tagline: "Transforming Enterprise Data into Actionable Intelligence.",
    subtitleBadge: "Business Intelligence · Data Analytics",
    category: "Data Analytics / Business Intelligence / Enterprise Software",
    shortCategory: "Business Intelligence",
    status: "Prototype",
    overview: [
      "VEDA is a cloud-ready enterprise analytics platform designed to consolidate information from multiple sources into unified dashboards for business intelligence and operational monitoring.",
      "It helps organizations visualize key performance indicators, analyze business information and monitor operational performance through interactive dashboards.",
    ],
    problem:
      "Organizations often depend on fragmented data systems, making it difficult to consolidate business information, monitor performance and generate meaningful operational insights.",
    solution: [
      "Developed a web-based analytics platform that brings information from multiple sources into a centralized interface with interactive visualizations and secure access to business metrics.",
    ],
    features: [
      "Interactive business dashboards",
      "Multi-source data aggregation",
      "KPI visualization",
      "Operational performance monitoring",
      "Interactive data visualization",
      "Secure authentication",
      "Responsive dashboard interface",
      "Cloud-ready architecture",
    ],
    architectureFlow:
      "Next.js → API Layer → Data Aggregation → Dashboard Components",
    impact: [
      "Unifies fragmented enterprise data streams into actionable KPI views and operational monitoring dashboards.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "11",
    slug: "devverse",
    title: "DevVerse — Collaborative Developer Community Platform",
    shortTitle: "DevVerse",
    tagline: "Where Developers Connect, Create and Collaborate.",
    subtitleBadge: "Developer Ecosystem · Community Platform",
    category: "Web Development / Developer Communities / Collaboration",
    shortCategory: "Developer Community",
    status: "Prototype",
    overview: [
      "DevVerse is a collaborative developer community platform designed to bring developers together through technical content sharing, project showcasing, repository discussions and knowledge exchange.",
      "It aims to provide a unified space where developers can establish their technical identity, discover projects and collaborate with other members of the developer ecosystem.",
    ],
    problem:
      "Developers often rely on multiple disconnected platforms for professional networking, technical blogging, repository sharing, collaboration and programming discussions. This fragmentation makes it difficult to maintain a unified developer presence and discover relevant technical communities.",
    solution: [
      "Created a developer-focused platform combining professional developer profiles, project showcases, technical blogging, repository reviews and community discussions.",
    ],
    features: [
      "Developer profile creation",
      "Technical project showcases",
      "GitHub repository sharing",
      "Repository reviews",
      "Technical blog publishing",
      "Developer discussion forums",
      "Community interactions",
      "Search and filtering",
      "Knowledge and resource sharing",
    ],
    impact: [
      "Consolidates developer profiles, technical writing, repository feedback, and community discussions into one cohesive ecosystem.",
    ],
    tags: ["Next.js", "React", "Node.js", "TypeScript"],
  },
  {
    number: "12",
    slug: "citinexus",
    title: "CitiNexus — Smart City Intelligence Dashboard",
    shortTitle: "CitiNexus",
    tagline: "Connecting Urban Infrastructure Through Intelligent Insights.",
    subtitleBadge: "Smart Cities · Urban Analytics",
    category: "Smart Cities / Data Visualization / Urban Technology",
    shortCategory: "Smart City Technology",
    status: "Prototype",
    overview: [
      "CitiNexus is a smart city intelligence dashboard designed to centralize urban infrastructure information and support data-driven municipal decision-making.",
      "The platform provides a unified visual interface for monitoring transportation, utilities and public infrastructure.",
    ],
    problem:
      "Municipal authorities often manage different public services through disconnected systems. This makes it difficult to monitor infrastructure, compare operational metrics and identify service-level issues.",
    solution: [
      "Developed a centralized urban analytics dashboard that brings transportation, electricity, water usage and public infrastructure information into a unified visualization platform.",
    ],
    features: [
      "Urban infrastructure monitoring",
      "Transportation analytics",
      "Electricity and utility dashboards",
      "Water usage visualization",
      "Interactive charts",
      "Public infrastructure monitoring",
      "Centralized information dashboard",
      "Responsive interface",
    ],
    impact: [
      "Provides municipal operators with unified visibility across utilities, transit, and civic infrastructure metrics.",
    ],
    tags: ["Next.js", "React", "Recharts", "TypeScript"],
  },
  {
    number: "13",
    slug: "aayush",
    title: "Aayush — Digital Ayurveda Knowledge Platform",
    shortTitle: "Aayush",
    tagline: "Bridging Traditional Wisdom with Digital Accessibility.",
    subtitleBadge: "Healthcare Technology · Knowledge Systems",
    category: "Digital Healthcare / Ayurveda / Knowledge Management",
    shortCategory: "Digital Healthcare Knowledge",
    status: "Completed",
    overview: [
      "Aayush is a digital knowledge platform designed to make traditional Ayurvedic information more accessible through a modern, searchable web interface.",
      "The platform organizes information about medicinal herbs, traditional wellness practices and educational resources, helping users explore Ayurvedic knowledge in a structured digital environment.",
    ],
    problem:
      "Traditional Ayurvedic information is distributed across books, regional resources and different educational sources. Finding and accessing organized information can be difficult for users interested in traditional wellness practices.",
    solution: [
      "Created an interactive digital platform that organizes Ayurvedic herbs, wellness information and educational resources into an accessible interface.",
    ],
    features: [
      "Searchable Ayurvedic herbal database",
      "Herbal information and descriptions",
      "Traditional wellness guides",
      "Educational resources",
      "Search functionality",
      "Organized knowledge categories",
      "Mobile-friendly interface",
    ],
    impact: [
      "Organizes fragmented traditional wellness resources into a clean, searchable digital reference.",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "14",
    slug: "suvitta",
    title: "Suvitta — Personal Finance & Investment Planner",
    shortTitle: "Suvitta",
    tagline: "Plan Better. Save Smarter. Build Your Financial Future.",
    subtitleBadge: "FinTech · Financial Analytics",
    category: "Financial Technology / Personal Finance / Data Visualization",
    shortCategory: "FinTech / Financial Planning",
    status: "Completed",
    overview: [
      "Suvitta is a personal finance planning application designed to help individuals understand their financial position, organize budgets and explore long-term savings and investment projections.",
      "The platform combines financial calculations and interactive visualizations to make personal financial planning more accessible.",
    ],
    problem:
      "Many personal finance tools are overly complex or difficult for beginners to understand. Individuals often struggle to track expenses, estimate savings growth and evaluate long-term financial goals.",
    solution: [
      "Built an intuitive financial dashboard that supports budgeting, savings planning, compound interest calculations and financial projections through interactive tools.",
    ],
    features: [
      "Personal budget planner",
      "Savings goal tracking",
      "Investment planning interface",
      "Compound interest calculator",
      "Long-term financial projections",
      "Interactive financial charts",
      "Local data persistence",
      "Browser-based data storage",
    ],
    impact: [
      "Helps users explore personal financial scenarios and understand how savings, investment assumptions and time horizons affect potential financial growth.",
    ],
    tags: ["React", "TypeScript", "Chart.js", "LocalStorage"],
  },
  {
    number: "15",
    slug: "sanjeevani",
    title: "Sanjeevani — Emergency Healthcare Resource Coordination Platform",
    shortTitle: "Sanjeevani",
    tagline: "Connecting Emergency Resources When Every Moment Matters.",
    subtitleBadge: "HealthTech · Real-Time Coordination",
    category: "Healthcare Technology / Real-Time Systems / Geolocation",
    shortCategory: "Healthcare / Real-Time Systems",
    status: "Prototype",
    overview: [
      "Sanjeevani is an emergency healthcare resource coordination platform designed to improve visibility into hospital resources and emergency service availability.",
      "The platform provides a centralized interface for monitoring ICU bed availability, ambulance locations, oxygen resources and emergency contacts, helping improve coordination between healthcare facilities and emergency responders.",
    ],
    problem:
      "During medical emergencies, patients and emergency responders may face delays because information about hospital capacity, available beds, ambulances and essential medical resources is fragmented or unavailable.",
    solution: [
      "Built a centralized healthcare coordination platform that provides an interface for healthcare facilities to share emergency resource information and monitor availability through dashboards and location-based services.",
    ],
    features: [
      "ICU bed availability monitoring",
      "Ambulance location tracking",
      "Hospital management dashboards",
      "Emergency resource monitoring",
      "Real-time information updates",
      "Emergency contact directory",
      "Geolocation support",
      "Centralized resource coordination",
    ],
    architectureFlow:
      "Next.js Frontend → Firebase Backend → Hospital Resource Data → Geolocation Services → Monitoring Dashboard",
    impact: [
      "Aims to reduce information gaps during emergency resource coordination and improve visibility into healthcare facility availability.",
    ],
    tags: ["Next.js", "Firebase", "TypeScript", "Geolocation API"],
  },
  {
    number: "16",
    slug: "surgiskill-ai",
    title: "SURGISKILL AI — Intelligent Surgical Suturing Skill Assessment & Training Platform",
    shortTitle: "SURGISKILL AI",
    tagline: "Training Precision. Assessing Technique. Advancing Surgical Education.",
    subtitleBadge: "Healthcare AI · Computer Vision · Surgical Education",
    category: "AI / Computer Vision / Healthcare Technology / Medical Education",
    shortCategory: "Healthcare AI / Computer Vision",
    status: "In Development",
    overview: [
      "SURGISKILL AI is an AI-powered surgical suturing training and skill assessment platform designed to assist medical students and surgical trainees in improving their suturing techniques through visual analysis and intelligent feedback.",
      "The platform aims to evaluate surgical suturing performance by analyzing procedural videos and visual cues, identifying technique-related parameters and providing structured feedback to support skill development.",
    ],
    problem:
      "Traditional surgical suturing training often depends heavily on instructor observation and manual evaluation. Assessing parameters such as needle positioning, entry and exit points, stitch spacing, thread handling and suturing consistency can be subjective and time-consuming.",
    solution: [
      "Developing an intelligent computer-vision-based assessment system that analyzes suturing procedures, evaluates technique-related parameters and provides visual feedback to trainees and instructors.",
      "The system is designed to compare observed suturing actions against reference procedural parameters and generate evidence-linked performance assessments.",
    ],
    features: [
      "Surgical wound and operating-field recognition",
      "Needle and thread detection",
      "Needle entry and exit point analysis",
      "Needle angle and trajectory assessment",
      "Stitch spacing evaluation",
      "Suture loop and thread-handling analysis",
      "Thread tension proxy assessment",
      "Technique-related visual feedback",
      "Green / Yellow / Red performance indicators",
      "Procedural event screenshots",
      "Evidence-linked assessment reports",
      "Faculty validation and review",
    ],
    architectureFlow:
      "Video Input → Image Processing → Object and Instrument Detection → Spatial and Temporal Analysis → Suturing Technique Assessment → Visual Feedback → Performance Report",
    differentiatorsTitle: "Core Assessment Parameters",
    differentiators: [
      {
        title: "Needle Positioning, Orientation & Trajectory",
        description:
          "Evaluates needle angle, entry and exit point accuracy, and path consistency across each stitch cycle.",
      },
      {
        title: "Stitch Spacing, Loop Formation & Handling",
        description:
          "Tracks stitch spacing uniformity, suture loop formation, and thread-handling visual indicators.",
      },
      {
        title: "Evidence-Linked Performance Scoring",
        description:
          "Pairs Green / Yellow / Red technique indicators with procedural event screenshots for faculty review.",
      },
    ],
    researchFoundation:
      "Draws on surgical skill assessment approaches such as OSATS, JIGSAWS, and recent research into computer-vision-based suturing assessment, AI-assisted video feedback, and surgical performance evaluation.",
    importantNote:
      "Important technical distinction: Actual tissue penetration depth and applied thread force cannot reliably be determined from ordinary RGB video alone. These require additional sensing or suitable measurement systems.",
    impact: [
      "Aims to make surgical suturing assessment more structured, repeatable and evidence-based, helping trainees identify technique-related mistakes while giving faculty better tools to review procedural performance.",
    ],
    tags: [
      "Computer Vision",
      "AI/ML",
      "Surgical Education",
      "Video Analysis",
      "OSATS",
      "JIGSAWS",
      "Healthcare AI",
    ],
  },
]

export function getOperaProjectBySlug(slug: string): OperaProject | undefined {
  return operaProjects.find((project) => project.slug === slug)
}
