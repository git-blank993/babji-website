import { db } from './index';
import { profile, workExperience, education, researchAreas, courses, projects, publications } from './schema';

async function seed() {
    console.log('Seeding database...');

    // 1. Profile
    const [profileId] = await db.insert(profile).values({
        fullName: 'Babji Srinivasan',
        email: 'babji.srinivasan@iitm.ac.in',
        designation: 'Professor',
        department: 'Applied Mechanics',
        instituition: 'IIT Madras',
        phone: '044-2257-4055',
        shortBio: 'Prof. Babji Srinivasan received his B.Tech degree in Instrumentation and control engineering from Madras Institute of Technology, Chennai, India. In 2008, he received the Master\'s degree in chemical engineering from the Indian Institute of Technology Madras, Chennai, India. He then started his doctoral work at the department of chemical engineering at Texas Tech University, Lubbock, TX, USA and received his doctorate in 2011.',
        longBio: 'In 2012, he joined the Indian Institute of Technology Gandhinagar, India as an Assistant Professor at the departments of chemical and electrical engineering. In 2020, Prof. Babji joined the Indian Institute of Technology Madras as an Associate Professor in the department of applied mechanics, IITM. His research interests include cognitive systems engineering, behavioural informatics and human cyber-physical systems.',
        profilePhotoUrl: '/images/profile.jpg', // Placeholder
        heroPhotoUrl: '/images/hero.jpg', // Placeholder
        linkedinUrl: 'https://linkedin.com',
        googleScholarUrl: 'https://scholar.google.com',
    }).returning({ id: profile.id });

    const pId = profileId.id;

    // 2. Work Experience
    await db.insert(workExperience).values([
        {
            profileId: pId,
            title: 'Professor',
            institution: 'Indian Institute of Technology Madras',
            startDate: '2020', // Approximate based on text "In 2020... joined... Associate Professor" -> Now Professor? Image says "Professor"
            endDate: 'Present',
            description: 'Applied Mechanics',
        },
        {
            profileId: pId,
            title: 'Assistant Professor',
            institution: 'Indian Institute of Technology Gandhinagar',
            startDate: 'December 2012',
            endDate: 'July 2020',
            description: 'Electrical Engineering, Chemical Engineering',
        },
        {
            profileId: pId,
            title: 'Visiting Assistant Professor',
            institution: 'Columbia University, New York',
            startDate: 'Summer 2014',
            endDate: 'Summer 2014',
        },
        {
            profileId: pId,
            title: 'Postdoctoral Research Scientist',
            institution: 'Columbia University, New York',
            startDate: 'January 2012',
            endDate: 'November 2012',
            description: 'Applied Mechanics',
        }
    ]);

    // 3. Education
    await db.insert(education).values([
        {
            profileId: pId,
            degree: 'PhD, Chemical Engineering',
            institution: 'Texas Tech University',
            yearStart: 'August 2008',
            yearEnd: 'May 2011',
        },
        {
            profileId: pId,
            degree: 'M.S., Chemical Engineering',
            institution: 'Indian Institute of Technology Madras',
            yearStart: 'August 2005',
            yearEnd: 'May 2008',
        },
        {
            profileId: pId,
            degree: 'B.Tech., Instrumentation and Control',
            institution: 'Madras Institute of Technology',
            yearStart: 'August 2001',
            yearEnd: 'May 2005',
        }
    ]);

    // 4. Research Areas
    await db.insert(researchAreas).values([
        {
            profileId: pId,
            title: 'Cognitive systems engineering',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            slug: 'cognitive-systems-engineering',
        },
        {
            profileId: pId,
            title: 'Behavioral informatics',
            description: 'Hardware development, instrumentation and analytics. Lorem ipsum dolor sit amet.',
            slug: 'behavioral-informatics',
        },
        {
            profileId: pId,
            title: 'Human cyber-physical systems',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            slug: 'human-cyber-physical-systems',
        }
    ]);

    // 5. Courses
    await db.insert(courses).values([
        {
            profileId: pId,
            title: 'Probability and Random Processes',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
        {
            profileId: pId,
            title: 'Applied Multivariate Data Analysis',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
        {
            profileId: pId,
            title: 'Design of Experiments',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        }
    ]);

    // 6. Projects
    await db.insert(projects).values([
        {
            profileId: pId,
            title: 'Intelligent power management system (IPMS) for monitoring, diagnosis and prognostics of electric loads in armored fighting vehicles.',
            fundingAgency: 'DRDO',
            status: 'Ongoing',
            startDate: 'July 2016',
            endDate: 'Present',
        },
        {
            profileId: pId,
            title: 'Advanced Optimization Strategies for Efficient Water and Energy Utilization in Batch Processes',
            fundingAgency: 'DST SPARC CALL',
            status: 'Ongoing',
            startDate: 'July 2016',
            endDate: 'Present',
        },
        {
            profileId: pId,
            title: 'Fundamental Limitations for Unordered Signal Sensing in the Presence of Noise',
            fundingAgency: 'SERB MATRICS',
            status: 'Ongoing',
            startDate: 'July 2016',
            endDate: 'Present',
        }
    ]);

    // 7. Publications
    await db.insert(publications).values([
        {
            profileId: pId,
            title: 'Recent Developments towards Enhancing Process Safety: Inherent Safety and Cognitive Engineering',
            authors: 'Mohd Umair Iqbal, Andreja Nemet, Zdravko Kravanja, Babji Srinivasan, Rajagopalan Srinivasan',
            year: 2019,
            venue: 'Journal of Loss Prevention in the Process Industries', // Guessed venue or generic
        },
        {
            profileId: pId,
            title: 'Towards Preventing Accidents in Process Industries by Inferring the Cognitive State of Control Room Operators through Eye Tracking',
            authors: 'Laya Das, Mohd Umair Iqbal, Punitkumar Bhavsar, Babji Srinivasan, Rajagopalan Srinivasan',
            year: 2018,
            venue: 'Computers & Chemical Engineering', // Guessed
        },
        {
            profileId: pId,
            title: 'Quantifying situation awareness of control room operators using eye-gaze behavior',
            authors: 'Punitkumar Bhavsar, Babji Srinivasan, Rajagopalan Srinivasan',
            year: 2017,
            venue: 'Computers & Chemical Engineering', // Guessed
        }
    ]);

    console.log('Seeding completed!');
}

seed().catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
