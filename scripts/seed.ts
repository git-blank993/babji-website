import { db } from "@/lib/db";
import { profile, researchAreas, publications, projects, people, blog } from "@/lib/db/schema";
import { researchAreasData, publicationsData, projectsData, peopleData, blogData } from "@/lib/data";

async function seed() {
    console.log("Seeding database...");

    // 1. Create Profile
    console.log("Creating profile...");
    await db.insert(profile).values({
        id: 1,
        fullName: 'Babji Srinivasan',
        email: 'babji.srinivasan@iitm.ac.in',
        designation: 'Professor',
        department: 'Applied Mechanics',
        instituition: 'IIT Madras',
        phone: '044-2257-4055',
        shortBio: 'Prof. Babji Srinivasan received his B.Tech degree in Instrumentation and control engineering from Madras Institute of Technology, Chennai, India. In 2008, he received the Master\'s degree in chemical engineering from the Indian Institute of Technology Madras, Chennai, India. He then started his doctoral work at the department of chemical engineering at Texas Tech University, Lubbock, TX, USA and received his doctorate in 2011.',
        aboutBio: 'In 2012, he joined the Indian Institute of Technology Gandhinagar, India as an Assistant Professor at the departments of chemical and electrical engineering. In 2020, Prof. Babji joined the Indian Institute of Technology Madras as an Associate Professor in the department of applied mechanics, IITM. His research interests include cognitive systems engineering, behavioural informatics and human cyber-physical systems.',
        aboutImage: '/about.jpeg',
        linkedinUrl: 'https://linkedin.com',
        googleScholarUrl: 'https://scholar.google.com',
        lastUpdated: new Date(),
    }).onConflictDoNothing();

    // 2. Research Areas
    console.log("Seeding research areas...");
    for (const area of researchAreasData) {
        await db.insert(researchAreas).values({
            profileId: 1,
            title: area.title,
            description: area.description,
            slug: area.slug,
            content: area.content,
            hasContent: area.hasContent,
            date: area.date,
            category: area.category,
        }).onConflictDoNothing();
    }

    // 3. Publications
    console.log("Seeding publications...");
    for (const pub of publicationsData) {
        await db.insert(publications).values({
            profileId: 1,
            title: pub.title,
            authors: pub.authors,
            year: pub.year,
            link: pub.link,
            category: pub.category,
            date: pub.date,
            description: pub.description,
        }).onConflictDoNothing();
    }

    // 4. Projects
    console.log("Seeding projects...");
    for (const proj of projectsData) {
        await db.insert(projects).values({
            profileId: 1,
            title: proj.title,
            category: proj.category,
            description: proj.description,
            fundingAgency: proj.fundingAgency,
            link: proj.link,
            status: 'Ongoing', // Default
            startDate: proj.date,
        }).onConflictDoNothing();
    }

    // 5. People
    console.log("Seeding people...");
    for (const person of peopleData) {
        await db.insert(people).values({
            profileId: 1,
            name: person.name,
            role: person.role,
            year: person.year,
            bio: person.bio,
            link: person.link,
            slug: person.slug,
            image: person.image,
            content: person.content,
        }).onConflictDoNothing();
    }

    // 6. Blog
    console.log("Seeding blog...");
    for (const post of blogData) {
        await db.insert(blog).values({
            profileId: 1,
            title: post.title,
            date: post.date,
            category: post.category,
            description: post.description,
            slug: post.slug,
            content: post.content,
        }).onConflictDoNothing();
    }

    console.log("Seeding complete!");
}

seed().catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
});
