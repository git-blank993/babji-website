'use server'

import { db } from "@/lib/db"
import { researchAreas, publications, projects, people, courses, blog, profile, workExperience, education, patents, awards } from "@/lib/db/schema"
import { eq, asc } from "drizzle-orm"
import { revalidatePath } from "next/cache"

// Profile
export async function getProfile() {
    return await db.select().from(profile).where(eq(profile.id, 1)).get()
}

export async function updateProfile(id: number, data: Partial<typeof profile.$inferSelect>) {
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

export async function createResearchArea(data: Omit<typeof researchAreas.$inferInsert, 'id' | 'profileId'>) {
    await db.insert(researchAreas).values({
        profileId: 1, // Hardcoded for now as single user
        ...data,
        category: data.category?.toLowerCase()
    })
    revalidatePath('/admin/research-areas')
}

export async function updateResearchArea(id: number, data: Partial<typeof researchAreas.$inferSelect>) {
    if (data.category) data.category = data.category.toLowerCase();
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

export async function createPublication(data: Omit<typeof publications.$inferInsert, 'id' | 'profileId'>) {
    await db.insert(publications).values({
        profileId: 1,
        ...data
    })
    revalidatePath('/admin/publications')
}

export async function updatePublication(id: number, data: Partial<typeof publications.$inferSelect>) {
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

export async function createProject(data: Omit<typeof projects.$inferInsert, 'id' | 'profileId'>) {
    await db.insert(projects).values({
        profileId: 1,
        ...data,
        category: data.category?.toLowerCase()
    })
    revalidatePath('/admin/projects')
}

export async function updateProject(id: number, data: Partial<typeof projects.$inferSelect>) {
    if (data.category) data.category = data.category.toLowerCase();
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

export async function createPerson(data: Omit<typeof people.$inferInsert, 'id' | 'profileId'>) {
    await db.insert(people).values({
        profileId: 1,
        ...data
    })
    revalidatePath('/admin/people')
}

export async function updatePerson(id: number, data: Partial<typeof people.$inferSelect>) {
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

export async function createCourse(data: Omit<typeof courses.$inferInsert, 'id' | 'profileId'>) {
    await db.insert(courses).values({
        profileId: 1,
        ...data,
        category: data.category?.toLowerCase()
    })
    revalidatePath('/admin/courses')
}

export async function updateCourse(id: number, data: Partial<typeof courses.$inferSelect>) {
    if (data.category) data.category = data.category.toLowerCase();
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

export async function createBlog(data: Omit<typeof blog.$inferInsert, 'id' | 'profileId'>) {
    await db.insert(blog).values({
        profileId: 1,
        ...data,
        category: data.category.toLowerCase()
    })
    revalidatePath('/admin/blog')
}

export async function updateBlog(id: number, data: Partial<typeof blog.$inferSelect>) {
    if (data.category) data.category = data.category.toLowerCase();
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

// Work Experience
export async function getWorkExperience() {
    return await db.select().from(workExperience).orderBy(asc(workExperience.displayOrder))
}

export async function getWorkExperienceItem(id: number) {
    return await db.select().from(workExperience).where(eq(workExperience.id, id)).get()
}

export async function createWorkExperience(data: Omit<typeof workExperience.$inferInsert, 'id' | 'profileId' | 'displayOrder'>) {
    // Get max order to append to end
    const pendingItems = await db.select().from(workExperience);
    const maxOrder = pendingItems.reduce((max, item) => Math.max(max, item.displayOrder), 0);

    await db.insert(workExperience).values({
        profileId: 1,
        displayOrder: maxOrder + 1,
        ...data
    })
    revalidatePath('/admin/experience')
    revalidatePath('/about')
}

export async function updateWorkExperience(id: number, data: Partial<typeof workExperience.$inferSelect>) {
    await db.update(workExperience).set(data).where(eq(workExperience.id, id))
    revalidatePath('/admin/experience')
    revalidatePath('/about')
}

export async function deleteWorkExperience(id: number) {
    await db.delete(workExperience).where(eq(workExperience.id, id))
    revalidatePath('/admin/experience')
    revalidatePath('/about')
}

export async function updateWorkExperienceOrder(items: { id: number, displayOrder: number }[]) {
    for (const item of items) {
        await db.update(workExperience)
            .set({ displayOrder: item.displayOrder })
            .where(eq(workExperience.id, item.id));
    }
    revalidatePath('/admin/experience')
    revalidatePath('/about')
}

// Education
export async function getEducation() {
    return await db.select().from(education).orderBy(asc(education.displayOrder))
}

export async function getEducationItem(id: number) {
    return await db.select().from(education).where(eq(education.id, id)).get()
}

export async function createEducation(data: Omit<typeof education.$inferInsert, 'id' | 'profileId' | 'displayOrder'>) {
    const pendingItems = await db.select().from(education);
    const maxOrder = pendingItems.reduce((max, item) => Math.max(max, item.displayOrder), 0);

    await db.insert(education).values({
        profileId: 1,
        displayOrder: maxOrder + 1,
        ...data
    })
    revalidatePath('/admin/education')
    revalidatePath('/about')
}

export async function updateEducation(id: number, data: Partial<typeof education.$inferSelect>) {
    await db.update(education).set(data).where(eq(education.id, id))
    revalidatePath('/admin/education')
    revalidatePath('/about')
}

export async function deleteEducation(id: number) {
    await db.delete(education).where(eq(education.id, id))
    revalidatePath('/admin/education')
    revalidatePath('/about')
}

export async function updateEducationOrder(items: { id: number, displayOrder: number }[]) {
    for (const item of items) {
        await db.update(education)
            .set({ displayOrder: item.displayOrder })
            .where(eq(education.id, item.id));
    }
    revalidatePath('/admin/education')
    revalidatePath('/about')
}

// Patents
export async function getPatents() {
    return await db.select().from(patents).orderBy(asc(patents.displayOrder))
}

export async function getPatent(id: number) {
    return await db.select().from(patents).where(eq(patents.id, id)).get()
}

export async function createPatent(data: Omit<typeof patents.$inferInsert, 'id' | 'profileId' | 'displayOrder'>) {
    const pendingItems = await db.select().from(patents);
    const maxOrder = pendingItems.reduce((max, item) => Math.max(max, item.displayOrder), 0);

    await db.insert(patents).values({
        profileId: 1,
        displayOrder: maxOrder + 1,
        ...data
    })
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}

export async function updatePatent(id: number, data: Partial<typeof patents.$inferSelect>) {
    await db.update(patents).set(data).where(eq(patents.id, id))
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}

export async function deletePatent(id: number) {
    await db.delete(patents).where(eq(patents.id, id))
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}

export async function updatePatentOrder(items: { id: number, displayOrder: number }[]) {
    for (const item of items) {
        await db.update(patents)
            .set({ displayOrder: item.displayOrder })
            .where(eq(patents.id, item.id));
    }
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}

// Awards
export async function getAwards() {
    return await db.select().from(awards).orderBy(asc(awards.displayOrder))
}

export async function getAward(id: number) {
    return await db.select().from(awards).where(eq(awards.id, id)).get()
}

export async function createAward(data: Omit<typeof awards.$inferInsert, 'id' | 'profileId' | 'displayOrder'>) {
    const pendingItems = await db.select().from(awards);
    const maxOrder = pendingItems.reduce((max, item) => Math.max(max, item.displayOrder), 0);

    await db.insert(awards).values({
        profileId: 1,
        displayOrder: maxOrder + 1,
        ...data
    })
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}

export async function updateAward(id: number, data: Partial<typeof awards.$inferSelect>) {
    await db.update(awards).set(data).where(eq(awards.id, id))
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}

export async function deleteAward(id: number) {
    await db.delete(awards).where(eq(awards.id, id))
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}

export async function updateAwardOrder(items: { id: number, displayOrder: number }[]) {
    for (const item of items) {
        await db.update(awards)
            .set({ displayOrder: item.displayOrder })
            .where(eq(awards.id, item.id));
    }
    revalidatePath('/awards-patents')
    revalidatePath('/work')
}
