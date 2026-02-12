/* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any */

import profileData from '@/data/profile.json';
import researchAreasData from '@/data/research-areas.json';
import publicationsData from '@/data/publications.json';
import projectsData from '@/data/projects.json';
import peopleData from '@/data/people.json';
import coursesData from '@/data/courses.json';
import blogData from '@/data/blog.json';
import workExperienceData from '@/data/work-experience.json';
import educationData from '@/data/education.json';
import patentsData from '@/data/patents.json';
import awardsData from '@/data/awards.json';

import {
    Profile, ResearchArea, Publication, Project, Person, Course, Blog,
    WorkExperience, Education, Patent, Award
} from "@/lib/types";

// Helper to simulate async behavior and return typed data
// Casting strictly as the JSON import might inferred as specific shapes
// We use 'as unknown as ...' to force the type if needed, or just let TS infer
// Since the JSON matches the interface (mostly), it should be fine.
// Dates in JSON are strings, but interfaces allow date strings.

// Profile
export async function getProfile(): Promise<Profile | undefined> {
    return profileData[0] as unknown as Profile;
}

export async function updateProfile(id: number, data: Partial<Profile>) {
    console.warn("updateProfile is not supported in static mode");
}

// Research Areas
export async function getResearchAreas(): Promise<ResearchArea[]> {
    return researchAreasData as unknown as ResearchArea[];
}

export async function getResearchArea(id: number): Promise<ResearchArea | undefined> {
    return (researchAreasData as unknown as ResearchArea[]).find(item => item.id === id);
}

export async function createResearchArea(data: any) { console.warn("Not supported"); }
export async function updateResearchArea(id: number, data: any) { console.warn("Not supported"); }
export async function deleteResearchArea(id: number) { console.warn("Not supported"); }

export async function getResearchAreaBySlug(slug: string): Promise<ResearchArea | undefined> {
    return (researchAreasData as unknown as ResearchArea[]).find(item => item.slug === slug);
}

// Publications
export async function getPublications(): Promise<Publication[]> {
    return publicationsData as unknown as Publication[];
}

export async function getPublication(id: number): Promise<Publication | undefined> {
    return (publicationsData as unknown as Publication[]).find(item => item.id === id);
}

export async function createPublication(data: any) { console.warn("Not supported"); }
export async function updatePublication(id: number, data: any) { console.warn("Not supported"); }
export async function deletePublication(id: number) { console.warn("Not supported"); }

// Projects
export async function getProjects(): Promise<Project[]> {
    return projectsData as unknown as Project[];
}

export async function getProject(id: number): Promise<Project | undefined> {
    return (projectsData as unknown as Project[]).find(item => item.id === id);
}

export async function createProject(data: any) { console.warn("Not supported"); }
export async function updateProject(id: number, data: any) { console.warn("Not supported"); }
export async function deleteProject(id: number) { console.warn("Not supported"); }

// People
export async function getPeople(): Promise<Person[]> {
    return peopleData as unknown as Person[];
}

export async function getPerson(id: number): Promise<Person | undefined> {
    return (peopleData as unknown as Person[]).find(item => item.id === id);
}

export async function createPerson(data: any) { console.warn("Not supported"); }
export async function updatePerson(id: number, data: any) { console.warn("Not supported"); }
export async function deletePerson(id: number) { console.warn("Not supported"); }

export async function getPersonBySlug(slug: string): Promise<Person | undefined> {
    return (peopleData as unknown as Person[]).find(item => item.slug === slug);
}

// Courses
export async function getCourses(): Promise<Course[]> {
    return coursesData as unknown as Course[];
}

export async function getCourse(id: number): Promise<Course | undefined> {
    return (coursesData as unknown as Course[]).find(item => item.id === id);
}

export async function createCourse(data: any) { console.warn("Not supported"); }
export async function updateCourse(id: number, data: any) { console.warn("Not supported"); }
export async function deleteCourse(id: number) { console.warn("Not supported"); }

// Blog
export async function getBlogs(): Promise<Blog[]> {
    return blogData as unknown as Blog[];
}

export async function getBlog(id: number): Promise<Blog | undefined> {
    return (blogData as unknown as Blog[]).find(item => item.id === id);
}

export async function createBlog(data: any) { console.warn("Not supported"); }
export async function updateBlog(id: number, data: any) { console.warn("Not supported"); }
export async function deleteBlog(id: number) { console.warn("Not supported"); }

export async function getBlogBySlug(slug: string): Promise<Blog | undefined> {
    return (blogData as unknown as Blog[]).find(item => item.slug === slug);
}

// Work Experience
export async function getWorkExperience(): Promise<WorkExperience[]> {
    const data = workExperienceData as unknown as WorkExperience[];
    return data.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getWorkExperienceItem(id: number): Promise<WorkExperience | undefined> {
    return (workExperienceData as unknown as WorkExperience[]).find(item => item.id === id);
}

export async function createWorkExperience(data: any) { console.warn("Not supported"); }
export async function updateWorkExperience(id: number, data: any) { console.warn("Not supported"); }
export async function deleteWorkExperience(id: number) { console.warn("Not supported"); }
export async function updateWorkExperienceOrder(items: any[]) { console.warn("Not supported"); }

// Education
export async function getEducation(): Promise<Education[]> {
    const data = educationData as unknown as Education[];
    return data.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getEducationItem(id: number): Promise<Education | undefined> {
    return (educationData as unknown as Education[]).find(item => item.id === id);
}

export async function createEducation(data: any) { console.warn("Not supported"); }
export async function updateEducation(id: number, data: any) { console.warn("Not supported"); }
export async function deleteEducation(id: number) { console.warn("Not supported"); }
export async function updateEducationOrder(items: any[]) { console.warn("Not supported"); }

// Patents
export async function getPatents(): Promise<Patent[]> {
    const data = patentsData as unknown as Patent[];
    return data.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getPatent(id: number): Promise<Patent | undefined> {
    return (patentsData as unknown as Patent[]).find(item => item.id === id);
}

export async function createPatent(data: any) { console.warn("Not supported"); }
export async function updatePatent(id: number, data: any) { console.warn("Not supported"); }
export async function deletePatent(id: number) { console.warn("Not supported"); }
export async function updatePatentOrder(items: any[]) { console.warn("Not supported"); }

// Awards
export async function getAwards(): Promise<Award[]> {
    const data = awardsData as unknown as Award[];
    return data.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getAward(id: number): Promise<Award | undefined> {
    return (awardsData as unknown as Award[]).find(item => item.id === id);
}

export async function createAward(data: any) { console.warn("Not supported"); }
export async function updateAward(id: number, data: any) { console.warn("Not supported"); }
export async function deleteAward(id: number) { console.warn("Not supported"); }
export async function updateAwardOrder(items: any[]) { console.warn("Not supported"); }
