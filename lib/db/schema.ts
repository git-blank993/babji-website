import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    username: text('username').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    role: text('role').default('user').notNull(), // 'admin' | 'user'
    createdAt: integer('created_at', { mode: 'timestamp' }).default(new Date()),
});

export const profile = sqliteTable('profile', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    fullName: text('full_name').notNull(),
    email: text('email').notNull(),
    designation: text('designation').notNull(),
    department: text('department').notNull(),
    instituition: text('instituition').notNull(),
    phone: text('phone'),
    shortBio: text('short_bio').notNull(),
    aboutBio: text('about_bio').notNull(),
    profilePhotoUrl: text('profile_photo_url'),
    aboutImage: text('about_image'),
    linkedinUrl: text('linkedin_url'),
    googleScholarUrl: text('google_scholar_url'),
    cvLink: text('cv_link'),
    orcid: text('orcid'),
    scopusId: text('scopus_id'),
    researchInterests: text('research_interests'), // JSON string or comma-separated
    lastUpdated: integer('last_updated', { mode: 'timestamp' }).default(new Date()),
});

export const workExperience = sqliteTable('work_experience', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    institution: text('institution').notNull(),
    location: text('location'),
    startDate: text('start_date').notNull(),
    endDate: text('end_date').notNull(),
    description: text('description'),
    displayOrder: integer('display_order').default(0).notNull(),
});

export const education = sqliteTable('education', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    degree: text('degree').notNull(),
    institution: text('institution').notNull(),
    location: text('location'),
    yearStart: text('year_start').notNull(),
    yearEnd: text('year_end').notNull(),
    displayOrder: integer('display_order').default(0).notNull(),
});

export const researchAreas = sqliteTable('research_areas', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    slug: text('slug').notNull(),
    content: text('content'), // Rich text content
    hasContent: integer('has_content', { mode: 'boolean' }).default(false),
    date: text('date'),
    category: text('category'),
    image: text('image'), // Base64 image
    featured: integer('featured', { mode: 'boolean' }).default(false),
});

export const courses = sqliteTable('courses', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    link: text('link'),
    category: text('category'),
    content: text('content'), // Rich text content
    semester: text('semester'),
    year: text('year'),
    role: text('role'), // 'Instructor', 'Tutor'
    feedbackScore: text('feedback_score'),
    studentsEnrolled: integer('students_enrolled'),
    displayOrder: integer('display_order').default(0).notNull(),
});

export const projects = sqliteTable('projects', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    fundingAgency: text('funding_agency'),
    status: text('status').notNull(), // 'Ongoing' | 'Completed'
    role: text('role'), // 'PI' | 'Co-PI'
    budget: text('budget'),
    startDate: text('start_date'),
    endDate: text('end_date'),
    link: text('link'),
    category: text('category'),
    description: text('description'),
    content: text('content'), // Rich text content
    date: text('date'),
    hasContent: integer('has_content', { mode: 'boolean' }).default(false),
    featured: integer('featured', { mode: 'boolean' }).default(false),
});

export const publications = sqliteTable('publications', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    link: text('link'),
    authors: text('authors').notNull(),
    year: integer('year').notNull(),
    category: text('category').default('journal').notNull(), // 'journal' | 'conference' | 'book' | 'book_chapter' | 'conference_abstract'
    date: text('date'), // "Nov 2024" etc.
    description: text('description'),
    featured: integer('featured', { mode: 'boolean' }).default(false),
});

export const patents = sqliteTable('patents', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    applicationNumber: text('application_number'),
    patentNumber: text('patent_number'),
    status: text('status'), // 'Filed' | 'Granted'
    year: text('year'),
    inventors: text('inventors'), // stored as string
    displayOrder: integer('display_order').default(0).notNull(),
});

export const awards = sqliteTable('awards', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    year: text('year').notNull(), // Can be range or single year
    organization: text('organization'),
    description: text('description'),
    displayOrder: integer('display_order').default(0).notNull(),
});

export const people = sqliteTable('people', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    name: text('name').notNull(),
    role: text('role').notNull(),
    year: text('year').notNull(),
    bio: text('bio').notNull(),
    link: text('link'),
    slug: text('slug').notNull(),
    image: text('image'), // Base64
    content: text('content'), // Rich text
});

export const blog = sqliteTable('blog', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id').references(() => profile.id).notNull(),
    title: text('title').notNull(),
    date: text('date').notNull(),
    category: text('category').notNull(),
    description: text('description').notNull(),
    slug: text('slug').notNull(),
    content: text('content').notNull(), // Rich text
});

// Types
export type User = typeof users.$inferSelect;
export type Profile = typeof profile.$inferSelect;
export type WorkExperience = typeof workExperience.$inferSelect;
export type Education = typeof education.$inferSelect;
export type ResearchArea = typeof researchAreas.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Publication = typeof publications.$inferSelect;
export type Patent = typeof patents.$inferSelect;
export type Award = typeof awards.$inferSelect;
export type Person = typeof people.$inferSelect;
export type Blog = typeof blog.$inferSelect;