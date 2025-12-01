'use server'

import { db } from "@/lib/db"
import { researchAreas, publications, projects, people, courses, blog, profile } from "@/lib/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

// Profile
export async function getProfile() {
    return await db.select().from(profile).where(eq(profile.id, 1)).get()
}

export async function updateProfile(id: number, data: any) {
    await db.update(profile).set(data).where(eq(profile.id, id))
    revalidatePath('/admin')
    revalidatePath('/')
}

// Research Areas
export async function getResearchAreas() {
    return await db.select().from(researchAreas)
}

export async function getResearchArea(id: number) {
    return await db.select().from(researchAreas).where(eq(researchAreas.id, id)).get()
}

export async function createResearchArea(data: any) {
    await db.insert(researchAreas).values({
        profileId: 1, // Hardcoded for now as single user
        ...data
    })
    revalidatePath('/admin/research-areas')
}

export async function updateResearchArea(id: number, data: any) {
    await db.update(researchAreas).set(data).where(eq(researchAreas.id, id))
    revalidatePath('/admin/research-areas')
}

export async function deleteResearchArea(id: number) {
    await db.delete(researchAreas).where(eq(researchAreas.id, id))
    revalidatePath('/admin/research-areas')
}

// Publications
export async function getPublications() {
    return await db.select().from(publications)
}

export async function getPublication(id: number) {
    return await db.select().from(publications).where(eq(publications.id, id)).get()
}

export async function createPublication(data: any) {
    await db.insert(publications).values({
        profileId: 1,
        ...data
    })
    revalidatePath('/admin/publications')
}

export async function updatePublication(id: number, data: any) {
    await db.update(publications).set(data).where(eq(publications.id, id))
    revalidatePath('/admin/publications')
}

export async function deletePublication(id: number) {
    await db.delete(publications).where(eq(publications.id, id))
    revalidatePath('/admin/publications')
}

// Projects
export async function getProjects() {
    return await db.select().from(projects)
}

export async function getProject(id: number) {
    return await db.select().from(projects).where(eq(projects.id, id)).get()
}

export async function createProject(data: any) {
    await db.insert(projects).values({
        profileId: 1,
        ...data
    })
    revalidatePath('/admin/projects')
}

export async function updateProject(id: number, data: any) {
    await db.update(projects).set(data).where(eq(projects.id, id))
    revalidatePath('/admin/projects')
}

export async function deleteProject(id: number) {
    await db.delete(projects).where(eq(projects.id, id))
    revalidatePath('/admin/projects')
}

// People
export async function getPeople() {
    return await db.select().from(people)
}

export async function getPerson(id: number) {
    return await db.select().from(people).where(eq(people.id, id)).get()
}

export async function createPerson(data: any) {
    await db.insert(people).values({
        profileId: 1,
        ...data
    })
    revalidatePath('/admin/people')
}

export async function updatePerson(id: number, data: any) {
    await db.update(people).set(data).where(eq(people.id, id))
    revalidatePath('/admin/people')
}

export async function deletePerson(id: number) {
    await db.delete(people).where(eq(people.id, id))
    revalidatePath('/admin/people')
}

// Courses
export async function getCourses() {
    return await db.select().from(courses)
}

export async function getCourse(id: number) {
    return await db.select().from(courses).where(eq(courses.id, id)).get()
}

export async function createCourse(data: any) {
    await db.insert(courses).values({
        profileId: 1,
        ...data
    })
    revalidatePath('/admin/courses')
}

export async function updateCourse(id: number, data: any) {
    await db.update(courses).set(data).where(eq(courses.id, id))
    revalidatePath('/admin/courses')
}

export async function deleteCourse(id: number) {
    await db.delete(courses).where(eq(courses.id, id))
    revalidatePath('/admin/courses')
}

// Blog
export async function getBlogs() {
    return await db.select().from(blog)
}

export async function getBlog(id: number) {
    return await db.select().from(blog).where(eq(blog.id, id)).get()
}

export async function createBlog(data: any) {
    await db.insert(blog).values({
        profileId: 1,
        ...data
    })
    revalidatePath('/admin/blog')
}

export async function updateBlog(id: number, data: any) {
    await db.update(blog).set(data).where(eq(blog.id, id))
    revalidatePath('/admin/blog')
}

export async function deleteBlog(id: number) {
    await db.delete(blog).where(eq(blog.id, id))
    revalidatePath('/admin/blog')
}

export async function getResearchAreaBySlug(slug: string) {
    return await db.select().from(researchAreas).where(eq(researchAreas.slug, slug)).get()
}

export async function getBlogBySlug(slug: string) {
    return await db.select().from(blog).where(eq(blog.slug, slug)).get()
}

export async function getPersonBySlug(slug: string) {
    return await db.select().from(people).where(eq(people.slug, slug)).get()
}
