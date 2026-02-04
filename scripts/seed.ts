import { db } from "../lib/db";
import { users, profile, workExperience, education, researchAreas, courses, projects, publications, people, blog, patents, awards } from "../lib/db/schema";
import { hash } from "bcryptjs";
import { eq } from "drizzle-orm";
import {
    researchAreasData,
    publicationsData,
    projectsData,
    peopleData,
    blogData,
    coursesData,
    educationData,
    workExperienceData,
    patentsData,
    awardsData
} from "../lib/data";

async function main() {
    console.log("Seeding started...");

    // 1. Admin User
    console.log("Checking admin user...");
    const existingUser = await db.select().from(users).where(eq(users.username, "admin")).limit(1);
    if (existingUser.length === 0) {
        const hashedPassword = await hash("admin123", 10);
        await db.insert(users).values({
            username: "admin",
            passwordHash: hashedPassword,
            role: "admin",
        });
        console.log("Admin user created.");
    } else {
        console.log("Admin user already exists.");
    }

    // 2. Profile
    console.log("Checking profile...");
    let profileId: number;
    const existingProfile = await db.select().from(profile).limit(1);

    const profileValues = {
        fullName: 'Babji Srinivasan',
        email: 'babji.srinivasan@iitm.ac.in',
        designation: 'Associate Professor',
        department: 'Department of Applied Mechanics and Biomedical Engineering',
        instituition: 'Indian Institute of Technology Madras',
        phone: '044-22574085',
        shortBio: 'Pioneering Cognitive Systems Engineering and Behavioural Informatics to design socio-technical systems that are resilient to human error and enhance human-machine collaboration. By bridging the gap between cognitive psychology and engineering, my research aims to enhance safety and efficiency in complex environments through human-centered design and advanced informatics.',
        aboutBio: `Dr. Babji Srinivasan is an Associate Professor at IIT Madras in the Department of Applied Mechanics and Biomedical Engineering. His career is dedicated to bridging the gap between cognitive psychology and engineering, specifically focusing on Cognitive Systems Engineering, Behavioural Informatics, and Human Cyber-Physical Systems.

Previously, he spent nearly a decade as an Assistant Professor at IIT Gandhinagar (2011–2020), where he laid the foundation for his research group. His work aims to design safety-critical socio-technical systems by integrating insights from social and organizational psychology with advanced engineering principles. 

With a distinguished record of over 60 high-impact journal publications, Dr. Srinivasan has mentored 8 PhD scholars, 2 MS researchers, and 24 M.Tech students. He continues to lead advancements in understanding human performance within complex technological landscapes, driving innovation in both industry and academia.`,
        profilePhotoUrl: '/profile.jpeg',
        aboutImage: '/about.jpeg',
        linkedinUrl: 'https://www.linkedin.com/in/babji-srinivasan-a0a1/',
        googleScholarUrl: 'https://scholar.google.com/citations?user=VZg52LwAAAAJ&hl=en',
        orcid: '0000-0001-9048-8692',
        scopusId: '36198763500',
        lastUpdated: new Date(),
    };

    if (existingProfile.length === 0) {
        const [newProfile] = await db.insert(profile).values(profileValues).returning();
        profileId = newProfile.id;
        console.log("Profile created.");
    } else {
        const existing = existingProfile[0];
        await db.update(profile).set(profileValues).where(eq(profile.id, existing.id));

        profileId = existing.id;
        console.log("Profile updated.");
    }

    // --- Helper to clear and re-seed (or just avoid duplicate inserts if using fixed IDs) ---
    // For simplicity in a seed script, we can often just clear and re-insert or use onConflictDoNothing.
    // However, since we don't have unique constraints on most fields other than id, let's just clear and re-seed 
    // these dependent tables for a clean slate.

    const clearAndReseed = true;

    if (clearAndReseed) {
        console.log("Clearing existing data for re-seeding...");
        await db.delete(workExperience).where(eq(workExperience.profileId, profileId));
        await db.delete(education).where(eq(education.profileId, profileId));
        await db.delete(researchAreas).where(eq(researchAreas.profileId, profileId));
        await db.delete(courses).where(eq(courses.profileId, profileId));
        await db.delete(projects).where(eq(projects.profileId, profileId));
        await db.delete(publications).where(eq(publications.profileId, profileId));
        await db.delete(people).where(eq(people.profileId, profileId));
        await db.delete(blog).where(eq(blog.profileId, profileId));
        await db.delete(patents).where(eq(patents.profileId, profileId));
        await db.delete(awards).where(eq(awards.profileId, profileId));
    }

    // 3. Work Experience
    console.log("Seeding work experience...");
    await db.insert(workExperience).values(workExperienceData.map(w => ({ ...w, profileId, id: undefined })));

    // 4. Education
    console.log("Seeding education...");
    await db.insert(education).values(educationData.map(e => ({ ...e, profileId, id: undefined })));

    // 5. Research Areas
    console.log("Seeding research areas...");
    await db.insert(researchAreas).values(researchAreasData.map(r => ({
        profileId,
        title: r.title,
        description: r.description,
        slug: r.slug,
        content: r.content,
        hasContent: r.hasContent,
        date: r.date,
        category: r.category,
        image: r.image,
        featured: r.featured
    })));

    // 6. Courses
    console.log("Seeding courses...");
    await db.insert(courses).values(coursesData.map(c => ({ ...c, profileId, id: undefined })));

    // 7. Projects
    console.log("Seeding projects...");
    await db.insert(projects).values(projectsData.map(p => ({
        profileId,
        title: p.title,
        category: p.category,
        description: p.description,
        fundingAgency: p.fundingAgency,
        link: p.link,
        status: p.status,
        date: p.date,
        hasContent: p.hasContent,
        featured: p.featured,
        content: p.content
    })));

    // 8. Publications
    console.log("Seeding publications...");
    await db.insert(publications).values(publicationsData.map(p => ({
        profileId,
        title: p.title,
        authors: p.authors,
        year: p.year,
        link: p.link,
        category: p.category,
        date: p.date,
        description: p.description,
        featured: p.featured
    })));

    // 9. People
    console.log("Seeding people...");
    if (peopleData.length > 0) {
        await db.insert(people).values(peopleData.map(p => ({
            profileId,
            name: p.name,
            role: p.role,
            year: p.year,
            bio: p.bio,
            link: p.link,
            slug: p.slug,
            image: p.image,
            content: p.content
        })));
    }

    // 10. Blog
    console.log("Seeding blog...");
    if (blogData.length > 0) {
        await db.insert(blog).values(blogData.map(b => ({ ...b, profileId, id: undefined })));
    }

    // 11. Patents
    console.log("Seeding patents...");
    if (patentsData.length > 0) {
        await db.insert(patents).values(patentsData.map(p => ({
            profileId,
            title: p.title,
            applicationNumber: p.applicationNumber,
            patentNumber: p.patentNumber,
            year: p.year,
            status: p.status,
            inventors: p.inventors,
            displayOrder: p.displayOrder
        })));
    }

    // 12. Awards
    console.log("Seeding awards...");
    if (awardsData.length > 0) {
        await db.insert(awards).values(awardsData.map(a => ({ ...a, profileId, id: undefined })));
    }

    console.log("Seeding completed successfully.");
    process.exit(0);
}

main().catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
});

