import { ResearchArea, Publication, Project } from "@/lib/db/schema";

export interface ExtendedResearchArea extends Omit<ResearchArea, 'date'> {
    content: string | null; // HTML or Markdown content for the blog page
    hasContent: boolean | null;
    date?: string | null; // Adding date for the "blog" feel
    category: string | null; // Adding category
    gradient: string; // Tailwind gradient classes
}

export interface ExtendedPublication extends Omit<Publication, 'date'> {
    category: string;
    date: string | null;
    description: string | null;
}

export interface ExtendedProject extends Project {
    featured: boolean | null;
}
