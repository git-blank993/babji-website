import { ExtendedResearchArea } from "@/lib/types";

export const researchAreasData: ExtendedResearchArea[] = [
    {
        id: 1,
        profileId: 1,
        title: 'Behavioural Informatics for high-risk industries',
        description: 'Studying cognitive behavior and human errors in high-risk cyber physical systems using minimally invasive sensors.',
        slug: 'behavioural-informatics-high-risk',
        hasContent: true,
        date: 'Ongoing',
        category: 'research area',
        gradient: 'from-pink-300 via-purple-300 to-indigo-400',
        image: null,
        featured: false,
        content: `
            <p>Statistics show that about 70% of the accidents in process industries are caused by improper decisions taken by humans (termed human errors). Typically, human errors play a major role in accidents across various high-risk industries such as aviation, process, nuclear and military. Some common reasons include the increasing scale and complexity of modern industries, reduction in staffing levels, and the retirement of experienced operators. Therefore, there is a need to develop a deeper understanding of human errors in process operations and strategies to prevent them.</p>
            
            <p>Our group is involved in developing a behavioral analytics platform to study the cognitive behavior of humans in various high-risk cyber physical systems. We focus on utilizing minimally invasive sensors (such as eye tracking systems, video and voice analytics, and dry electrode EEG systems) to obtain data used to develop various cognitive metrics. These metrics are then used to perform cognitive studies to understand cognitive workload, training adequacy, HMI design, decision making, and situation awareness of operators.</p>
            
            <p>Dr. Srinivasan’s group has been working in this area for the past 11 years and has graduated 5 PhD students. At IIT-Madras, research in this field has led to 11 Journal articles, 3 patents (1 filed, 2 disclosed), and significant funding support totaling over Rs. 3.6 Crores from 6 projects in the past 4 years.</p>
        `
    },
    {
        id: 2,
        profileId: 1,
        title: 'Cognitive Performance & Mental Modeling',
        description: 'Developing operator mental models using multi-scale data and indigenous eye-tracking systems.',
        slug: 'cognitive-performance-mental-modeling',
        hasContent: true,
        date: 'Ongoing',
        category: 'research area',
        gradient: 'from-cyan-200 via-cyan-400 to-blue-500',
        image: null,
        featured: false,
        content: `
            <p>In typical human-automation environments, operators must monitor processes for abnormalities, assess situations to understand the system state, and plan/implement responses. For these tasks, it is critical for the operator to develop a correct mental model of the system. While traditional training assessment is often subjective and action-based, our research utilizes eye tracking to understand cognitive behavior more deeply.</p>

            <p>Our group, in collaboration with Dr. Rajagopalan Srinivasan, has developed <strong>DhrushtiAI</strong>—an indigenous multi-screen eye tracking system (Patent number: 421055) that surpasses the capabilities of existing state-of-the-art systems. We utilize eye tracking measures to develop training evaluation strategies using multiscale data.</p>

            <p>Finally, we developed a Hidden Markov Model (HMM) of the operator involving various cognitive states. We formulated three important axioms using this HMM model and validated them using experimental results. For instance, successfully developing a correct mental model results in state transition probabilities that tend to zero for irrelevant areas of interest.</p>
        `
    },
    {
        id: 3,
        profileId: 1,
        title: 'Human Digital Twin (HDT)',
        description: 'Simulating operator behavior during abnormal situations using ACT-R cognitive architecture.',
        slug: 'human-digital-twin',
        hasContent: true,
        date: 'Ongoing',
        category: 'research area',
        gradient: 'from-yellow-200 via-orange-300 to-red-400',
        image: null,
        featured: false,
        content: `
            <p>A Human Digital Twin (HDT) can simulate a control room operator’s behavior, even during abnormal situations. It can be used to generate a large database of human behavior during abnormalities, which helps in identifying and rectifying flaws in novice operators' mental models. Our group developed an HDT using the <strong>ACT-R (Adaptive Control of Thought-Rational)</strong> cognitive architecture.</p>

            <p>The HDT’s behavior involves two phases:
            <ul>
                <li><strong>Problem Identification:</strong> The twin familiarizes itself with the abnormality by attending to alarm panels and tags (4 goals, 13 production rules).</li>
                <li><strong>Problem Solving:</strong> A continuous cycle of Conceptualization, Experimentation, and Reflection.</li>
            </ul></p>

            <p>We validated the HDT using the eye gaze behavior of 10 human subjects who completed 110 disturbance rejection tasks. The results indicate that the HDT exhibits similar gaze behaviors as human subjects, even in abnormal situations, demonstrating that its cognitive capabilities are comparable to those of human operators.</p>
        `
    },
    {
        id: 4,
        profileId: 1,
        title: 'Vision and IoT for Sport Analytics & Physical Education',
        description: 'Developing affordable tech solutions for elite and grass-root athletes in boxing, racket sports, and cricket.',
        slug: 'sports-analytics',
        hasContent: true,
        date: 'Ongoing',
        category: 'research area',
        gradient: 'from-green-300 via-emerald-300 to-teal-400',
        image: null,
        featured: false,
        content: `
            <p>Working as part of the Centre of Excellence in Sports Science and Analytics (CESSA) at IIT M, our research focuses on cost-effective sports tech products for boxing, tennis, badminton, and cricket. We bridge the gap between expensive elite-level technology and accessible solutions for grass-root players.</p>

            <h3>Smartboxer: Advanced Performance Analysis for Boxers</h3>
            <p>The Smartboxer system is a vision-based analytics platform that automates the analysis of combat sports using a single overhead camera. It overcomes challenges like unconventional angles, complex backgrounds, and rapid movements to provide key metrics:
            <ul>
                <li><strong>Zone Management:</strong> Positional analytics within strategic zones.</li>
                <li><strong>Hotspot Analysis:</strong> Footprint mapping inside the ring.</li>
                <li><strong>Engagement-Disengagement Index:</strong> Level of interaction between boxers.</li>
                <li><strong>Directional Tendency:</strong> Movement patterns (front, back, left, right).</li>
            </ul></p>
            
            <h3>Performance Assessment in Racket Sports</h3>
            <p>We have developed an advanced system to track small, fast-moving inanimate objects (balls and shuttles) using mobile phone cameras. The system utilizes image processing techniques for static background extraction, gradient detection, and quadrilateral point detection to track trajectories and extract performance metrics in badminton and cricket.</p>
        `
    }
];
