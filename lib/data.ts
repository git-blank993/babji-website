import { ResearchArea, Publication } from "@/lib/db/schema";

export interface ExtendedResearchArea extends ResearchArea {
    content?: string; // HTML or Markdown content for the blog page
    hasContent: boolean;
    date?: string; // Adding date for the "blog" feel
    category?: string; // Adding category
    gradient: string; // Tailwind gradient classes
}

export const researchAreasData: ExtendedResearchArea[] = [
    {
        id: 1,
        profileId: 1,
        title: 'Cognitive systems engineering',
        description: 'Investigating the intersection of human cognition and complex systems to enhance safety and efficiency.',
        slug: 'cognitive-systems-engineering',
        hasContent: true,
        date: 'November 24, 2025',
        category: 'Ongoing Work',
        gradient: 'from-pink-300 via-purple-300 to-indigo-400',
        content: `
            <h2>The Challenge of Complexity</h2>
            <p>Modern socio-technical systems are becoming increasingly complex. From nuclear power plants to air traffic control, the demands on human operators are growing. Cognitive Systems Engineering (CSE) provides a framework for understanding these demands and designing systems that support, rather than hinder, human performance.</p>
            
            <h2>Our Approach</h2>
            <p>We employ a variety of methods to study cognitive work in context. This includes field studies, cognitive task analysis, and controlled experiments. Our goal is to uncover the "deep structure" of the domain—the fundamental constraints and relationships that shape expert performance.</p>
            
            <h2>Key Findings</h2>
            <p>Recent work has highlighted the importance of "resilience"—the ability of a system to adapt to surprise. We have found that rigid procedures often fail in the face of unforeseen events. Instead, operators need tools that help them anticipate future states and adapt their strategies accordingly.</p>
            
            <h2>Future Directions</h2>
            <p>We are currently exploring the use of ecological interface design (EID) to create displays that make the constraints of the system directly visible to the operator. This allows for more effective problem-solving and reduces the cognitive load associated with mental simulation.</p>
        `
    },
    {
        id: 2,
        profileId: 1,
        title: 'Behavioral informatics',
        description: 'Using data analytics and instrumentation to understand and predict human behavior in various contexts.',
        slug: 'behavioral-informatics',
        hasContent: true,
        date: 'October 15, 2025',
        category: 'Ongoing Work',
        gradient: 'from-cyan-200 via-cyan-400 to-blue-500',
        content: `
            <h2>Sensing Human Behavior</h2>
            <p>Behavioral Informatics involves the use of sensing technology and data analytics to capture, model, and understand human behavior. This interdisciplinary field combines computer science, psychology, and engineering.</p>
            
            <h2>Wearable Technology</h2>
            <p>We are currently developing wearable sensors to track physiological markers of stress and fatigue in real-time. This data is used to build predictive models that can alert individuals before performance degradation occurs.</p>
            
            <h2>Data-Driven Insights</h2>
            <p>By analyzing large datasets of human behavior, we can identify patterns that are invisible to the naked eye. These insights can inform the design of better work environments, training programs, and health interventions.</p>
        `
    },
    {
        id: 3,
        profileId: 1,
        title: 'Human cyber-physical systems',
        description: 'Designing integrated systems where human operators interact seamlessly with physical and computational components.',
        slug: 'human-cyber-physical-systems',
        hasContent: false,
        date: 'September 01, 2025',
        category: 'Ongoing Work',
        gradient: 'from-yellow-200 via-orange-300 to-red-400',
    }
];

export interface ExtendedPublication extends Publication {
    category: string;
    date: string;
    description: string;
}

export const publicationsData: ExtendedPublication[] = [
    {
        id: 1,
        profileId: 1,
        title: 'Early experiments in accelerating science with GPT-5',
        authors: 'OpenAI',
        year: 2025,
        link: "#",
        category: 'Publication',
        date: 'Nov 20, 2025',
        description: 'OpenAI introduces the first research cases showing how GPT-5 accelerates scientific progress across math, physics, biology, and computer science. Explore how AI and researchers collaborate...'
    },
    {
        id: 2,
        profileId: 1,
        title: 'GPT-5.1-Codex-Max System Card',
        authors: 'OpenAI',
        year: 2025,
        link: "#",
        category: 'Publication',
        date: 'Nov 19, 2025',
        description: 'This system card outlines the comprehensive safety measures implemented for GPT-5.1-CodexMax. It details both model-level mitigations, such as specialized safety training for harmful...'
    },
    {
        id: 3,
        profileId: 1,
        title: 'Understanding neural networks through sparse circuits',
        authors: 'OpenAI',
        year: 2025,
        link: "#",
        category: 'Publication',
        date: 'Nov 13, 2025',
        description: 'OpenAI is exploring mechanistic interpretability to understand how neural networks reason. Our new sparse model approach could make AI systems more transparent and support safer, more...'
    },
    {
        id: 4,
        profileId: 1,
        title: 'GPT-5.1 Instant and GPT-5.1 Thinking System Card Addendum',
        authors: 'OpenAI',
        year: 2025,
        link: "#",
        category: 'Publication',
        date: 'Nov 12, 2025',
        description: 'This GPT-5 system card addendum provides updated safety metrics for GPT-5.1 Instant and Thinking, including new evaluations for mental health and emotional reliance.'
    },
    {
        id: 5,
        profileId: 1,
        title: 'Addendum to GPT-5 System Card: Sensitive conversations',
        authors: 'OpenAI',
        year: 2025,
        link: "#",
        category: 'Publication',
        date: 'Oct 27, 2025',
        description: 'This system card details GPT-5\'s improvements in handling sensitive conversations, including new benchmarks for emotional reliance, mental health, and jailbreak resistance.'
    }
];

export interface ExtendedProject {
    id: number;
    title: string;
    category: string;
    date: string;
    description: string;
    link?: string;
    fundingAgency?: string;
}

export const projectsData: ExtendedProject[] = [
    {
        id: 1,
        title: 'AI for Sustainable Supply Chains',
        category: 'Funded Projects',
        date: 'Jan 15, 2025',
        description: 'Developing AI-driven models to optimize supply chain logistics for reduced carbon footprint.',
        fundingAgency: 'National Science Foundation',
        link: '#'
    },
    {
        id: 2,
        title: 'Human-AI Teaming in Healthcare',
        category: 'Funded Projects',
        date: 'Aug 10, 2024',
        description: 'Investigating trust and reliance in human-AI teams within critical healthcare settings.',
        fundingAgency: 'National Institutes of Health',
        link: '#'
    }
];

export type ContentItem = {
    id: number | string;
    title: string;
    category: string;
    date: string;
    description: string;
    link?: string | null;
    slug?: string; // For internal routing (Work items)
    authors?: string; // For publications
};

export const allContentData: ContentItem[] = [
    ...researchAreasData.map(item => ({
        id: `work-${item.id}`,
        title: item.title,
        category: item.category || 'Ongoing Work',
        date: item.date || '2025',
        description: item.description,
        slug: item.slug,
        link: `/work/${item.slug}`
    })),
    ...publicationsData.map(item => ({
        id: `pub-${item.id}`,
        title: item.title,
        category: item.category,
        date: item.date,
        description: item.description,
        link: item.link,
        authors: item.authors
    })),
    ...projectsData.map(item => ({
        id: `proj-${item.id}`,
        title: item.title,
        category: item.category,
        date: item.date,
        description: item.description,
        link: item.link
    }))
];

export interface Person {
    id: number;
    name: string;
    role: string; // PhD, MS, MTech, JRF, Alumni
    year: string; // e.g., "2023 - Present"
    bio: string;
    link?: string;
    slug: string;
    content?: string;
    image?: string;
}

export const peopleData: Person[] = [
    {
        id: 1,
        name: "Rahul Sharma",
        role: "PhD Scholar",
        year: "2023 - Present",
        bio: "Researching cognitive load in safety-critical systems. Previously worked at ISRO.",
        link: "#",
        slug: "rahul-sharma",
        image: "/placeholder-user.jpg",
        content: `
            <h2>Research Focus</h2>
            <p>Rahul's research investigates how cognitive load affects decision-making in high-stakes environments. By using eye-tracking and physiological sensors, he aims to develop real-time adaptive interfaces for control room operators.</p>
            <h2>Background</h2>
            <p>Before joining the lab, Rahul worked as a Systems Engineer at ISRO, where he contributed to the telemetry systems for the Chandrayaan missions.</p>
        `
    },
    {
        id: 2,
        name: "Priya Patel",
        role: "PhD Scholar",
        year: "2022 - Present",
        bio: "Focusing on human-AI teaming and trust calibration in healthcare domains.",
        link: "#",
        slug: "priya-patel",
        image: "/placeholder-user.jpg",
        content: `
            <h2>Research Focus</h2>
            <p>Priya studies the dynamics of trust between clinicians and AI diagnostic tools. Her work seeks to identify the factors that lead to over-reliance or under-reliance on AI recommendations.</p>
        `
    },
    {
        id: 3,
        name: "Amit Kumar",
        role: "MS Scholar",
        year: "2024 - Present",
        bio: "Developing eye-tracking pipelines for behavioral analysis.",
        link: "#",
        slug: "amit-kumar",
        image: "/placeholder-user.jpg",
        content: `
            <h2>Research Focus</h2>
            <p>Amit is building robust computer vision pipelines to analyze gaze patterns in naturalistic settings. His work enables the lab to take research out of the controlled lab environment and into the real world.</p>
        `
    },
    {
        id: 4,
        name: "Sneha Gupta",
        role: "M.Tech Student",
        year: "2024 - 2026",
        bio: "Working on LLM applications for process safety.",
        link: "#",
        slug: "sneha-gupta",
        image: "/placeholder-user.jpg",
        content: `
            <h2>Research Focus</h2>
            <p>Sneha is exploring how Large Language Models can assist safety engineers in analyzing hazard reports and identifying potential risks in chemical process plants.</p>
        `
    },
    {
        id: 5,
        name: "Vikram Singh",
        role: "JRF",
        year: "2024 - Present",
        bio: "Assisting with data collection and analysis for the NSF project.",
        link: "#",
        slug: "vikram-singh",
        image: "/placeholder-user.jpg",
        content: `
            <h2>Role</h2>
            <p>Vikram coordinates data collection efforts for our multi-site study on supply chain resilience. He manages the participant database and ensures data quality.</p>
        `
    },
    {
        id: 6,
        name: "Dr. Anjali Desai",
        role: "Alumni",
        year: "PhD (2018 - 2023)",
        bio: "Thesis: 'Resilience Engineering in Chemical Plants'. Now a Postdoc at MIT.",
        link: "#",
        slug: "anjali-desai",
        image: "/placeholder-user.jpg",
        content: `
            <h2>Thesis Abstract</h2>
            <p>Anjali's thesis proposed a new framework for assessing resilience in chemical processing plants. Her work has been cited in major safety engineering journals.</p>
            <h2>Current Role</h2>
            <p>She is currently a Postdoctoral Fellow at MIT's Systems Engineering Research Center.</p>
        `
    },
    {
        id: 7,
        name: "Rohan Mehta",
        role: "Alumni",
        year: "M.Tech (2021 - 2023)",
        bio: "Now a Data Scientist at Google.",
        link: "#",
        slug: "rohan-mehta",
        image: "/placeholder-user.jpg",
        content: `
            <h2>Current Role</h2>
            <p>Rohan is a Data Scientist at Google, working on improving the relevance of search results using machine learning.</p>
        `
    }
];

export interface Blog {
    id: number;
    title: string;
    date: string;
    category: string;
    description: string;
    slug: string;
    content: string;
}

export const blogData: Blog[] = [
    {
        id: 1,
        title: "The Future of Human-AI Teaming",
        date: "Nov 28, 2025",
        category: "Tech",
        description: "Exploring how AI agents will collaborate with humans in complex environments, moving beyond simple tools to true teammates.",
        slug: "future-human-ai-teaming",
        content: `
            <h2>Beyond Automation</h2>
            <p>As AI systems become more capable, the paradigm is shifting from automation to collaboration. In this post, we discuss the challenges and opportunities of designing AI teammates that can understand human intent and adapt to changing context.</p>
            <h2>Trust and Transparency</h2>
            <p>A key enabler of effective teaming is trust. We explore recent research on explainable AI and how it can help build appropriate levels of trust in human-AI teams.</p>
        `
    },
    {
        id: 2,
        title: "Reflections on a Decade of Research",
        date: "Oct 10, 2025",
        category: "Personal",
        description: "Looking back at the evolution of our lab and the key milestones that have shaped our research agenda.",
        slug: "decade-of-research",
        content: `
            <h2>Humble Beginnings</h2>
            <p>Ten years ago, we started with a small room and a big idea. Today, we are a thriving community of researchers tackling some of the most pressing challenges in cognitive systems engineering.</p>
            <h2>Key Milestones</h2>
            <p>From our first NSF grant to our recent best paper award, we highlight the moments that have defined our journey.</p>
        `
    },
    {
        id: 3,
        title: "Why Safety Engineering Matters",
        date: "Sep 05, 2025",
        category: "Opinion",
        description: "In an era of rapid technological change, safety engineering is more important than ever. Here's why.",
        slug: "safety-engineering-matters",
        content: `
            <h2>The Cost of Failure</h2>
            <p>We often take safety for granted until something goes wrong. In this post, we argue that safety should be a first-class citizen in the design process, not an afterthought.</p>
            <h2>A Systems Perspective</h2>
            <p>Safety is an emergent property of the system. We discuss why a reductionist approach to safety is destined to fail and advocate for a systems thinking approach.</p>
        `
    }
];
