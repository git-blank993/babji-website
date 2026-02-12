
export interface User {
    id: number;
    username: string;
    passwordHash: string;
    role: string;
    createdAt: Date | string | null;
}

export interface Profile {
    id: number;
    fullName: string;
    email: string;
    designation: string;
    department: string;
    instituition: string;
    phone: string | null;
    shortBio: string;
    aboutBio: string;
    profilePhotoUrl: string | null;
    aboutImage: string | null;
    linkedinUrl: string | null;
    googleScholarUrl: string | null;
    cvLink: string | null;
    orcid: string | null;
    scopusId: string | null;
    researchInterests: string | null;
    lastUpdated: Date | string | null;
}

export interface WorkExperience {
    id: number;
    profileId: number;
    title: string;
    institution: string;
    location: string | null;
    startDate: string;
    endDate: string;
    description: string | null;
    displayOrder: number;
}

export interface Education {
    id: number;
    profileId: number;
    degree: string;
    institution: string;
    location: string | null;
    yearStart: string;
    yearEnd: string;
    displayOrder: number;
}

export interface ResearchArea {
    id: number;
    profileId: number;
    title: string;
    description: string;
    slug: string;
    content: string | null;
    hasContent: boolean | null;
    date: string | null;
    category: string | null;
    image: string | null;
    featured: boolean | null;
}

export interface Course {
    id: number;
    profileId: number;
    title: string;
    description: string;
    link: string | null;
    category: string | null;
    content: string | null;
    semester: string | null;
    year: string | null;
    role: string | null;
    feedbackScore: string | null;
    studentsEnrolled: number | null;
    displayOrder: number;
}

export interface Project {
    id: number;
    profileId: number;
    title: string;
    fundingAgency: string | null;
    status: string;
    role: string | null;
    budget: string | null;
    startDate: string | null;
    endDate: string | null;
    link: string | null;
    category: string | null;
    description: string | null;
    content: string | null;
    date: string | null;
    hasContent: boolean | null;
    featured: boolean | null;
}

export interface Publication {
    id: number;
    profileId: number;
    title: string;
    link: string | null;
    authors: string;
    year: number;
    category: string;
    date: string | null;
    description: string | null;
    featured: boolean | null;
}

export interface Patent {
    id: number;
    profileId: number;
    title: string;
    applicationNumber: string | null;
    patentNumber: string | null;
    status: string | null;
    year: string | null;
    inventors: string | null;
    displayOrder: number;
}

export interface Award {
    id: number;
    profileId: number;
    title: string;
    year: string;
    organization: string | null;
    description: string | null;
    displayOrder: number;
}

export interface Person {
    id: number;
    profileId: number;
    name: string;
    role: string;
    year: string;
    bio: string;
    link: string | null;
    slug: string;
    image: string | null;
    content: string | null;
}

export interface Blog {
    id: number;
    profileId: number;
    title: string;
    date: string;
    category: string;
    description: string;
    slug: string;
    content: string;
}

export interface ExtendedResearchArea extends Omit<ResearchArea, 'date'> {
    content: string | null;
    hasContent: boolean | null;
    date?: string | null;
    category: string | null;
    gradient?: string;
}

export interface ExtendedPublication extends Omit<Publication, 'date'> {
    category: string;
    date: string | null;
    description: string | null;
}

export interface ExtendedProject extends Project {
    featured: boolean | null;
}
